// Server-only data access for blog articles.
//
// Production reads from the live Hostinger MySQL database (mysql2). For local
// development and testing you can set ARTICLES_SOURCE=sqlfile to read from the
// bundled SQL dump instead (no database connection required).
//
// Env (see .env.example):
//   DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME  — live MySQL
//   (REG_* is accepted too, see lib/db-config.js)
//   ARTICLES_SOURCE=sqlfile                          — use the SQL dump instead
//
// This module is imported only from Server Components, so it never ships to the
// browser (it touches `fs` and `mysql2`, which would break a client bundle).

import { siteDbConfig, openPool } from "@/lib/db-config";
import { applyOverrides, removeUnheldClaims, REDIRECTED } from "./blog-overrides";

const USE_SQL_FILE = process.env.ARTICLES_SOURCE === "sqlfile";

/* ========================================================================
   Live MySQL (default)
   ======================================================================== */
let _pool = null;

async function getPool() {
  if (_pool) return _pool;
  _pool = await openPool("blog", siteDbConfig());
  return _pool;
}

async function dbGetArticleBySlug(slug) {
  const pool = await getPool();
  const [rows] = await pool.query("SELECT * FROM `articles` WHERE `slug` = ? LIMIT 1", [slug]);
  return rows[0] || null;
}

async function dbGetAllArticles() {
  const pool = await getPool();
  const [rows] = await pool.query(
    "SELECT `id`,`title`,`slug`,`published_date`,`modified_date`,`author`,`cover_image`,`title_tag`,`a_cat` FROM `articles` ORDER BY `published_date` DESC, `id` DESC"
  );
  return rows;
}

async function dbGetFaqs(articleId) {
  const pool = await getPool();
  const [rows] = await pool.query(
    "SELECT `question`,`answer` FROM `article_faqs` WHERE `article_id` = ? ORDER BY `id` ASC",
    [articleId]
  );
  return rows;
}

/* ========================================================================
   SQL-dump fallback (ARTICLES_SOURCE=sqlfile) — dev / offline testing
   ======================================================================== */
let _sqlCache = null;

function loadSqlDump() {
  if (_sqlCache) return _sqlCache;
  const fs = require("fs");
  const path = require("path");
  const mainSql = fs.readFileSync(path.join(process.cwd(), "u511577297_adhiroha_clean.sql"), "utf8");
  // Prefer the dedicated, kept-up-to-date articles.sql for article content when
  // it exists; fall back to the full dump. FAQs live only in the full dump.
  const articlesFile = path.join(process.cwd(), "articles.sql");
  const articlesSql = fs.existsSync(articlesFile) ? fs.readFileSync(articlesFile, "utf8") : mainSql;
  _sqlCache = {
    articles: parseInsert(articlesSql, "articles", ARTICLE_COLS),
    faqs: parseInsert(mainSql, "article_faqs", FAQ_COLS),
  };
  return _sqlCache;
}

const ARTICLE_COLS = [
  "id", "title", "slug", "content", "published_date", "modified_date",
  "author", "publisher", "cover_image", "title_tag", "a_cat",
];
const FAQ_COLS = ["id", "article_id", "question", "answer"];

// Parse every `INSERT INTO <table> (...) VALUES (...),(...);` row into objects.
function parseInsert(sql, table, cols) {
  const out = [];
  const re = new RegExp("INSERT INTO `" + table + "` \\([^)]*\\) VALUES\\s*([\\s\\S]*?);\\s*\\n", "g");
  let m;
  while ((m = re.exec(sql)) !== null) {
    for (const row of splitValues(m[1])) {
      const fields = parseFields(row);
      if (fields.length < cols.length) continue;
      const obj = {};
      cols.forEach((c, i) => (obj[c] = unquote(fields[i])));
      out.push(obj);
    }
  }
  return out;
}

// Split "(...),(...)" into top-level tuple bodies, respecting quotes/escapes.
function splitValues(s) {
  const rows = [];
  let depth = 0, cur = "", inq = false, esc = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inq) {
      cur += c;
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === "'") inq = false;
    } else if (c === "'") { inq = true; cur += c; }
    else if (c === "(") { if (depth === 0) cur = ""; else cur += c; depth++; }
    else if (c === ")") { depth--; if (depth === 0) rows.push(cur); else cur += c; }
    else if (depth > 0) cur += c;
  }
  return rows;
}

// Split one tuple body into fields on top-level commas.
function parseFields(row) {
  const fields = [];
  let cur = "", inq = false, esc = false;
  for (const c of row) {
    if (inq) {
      cur += c;
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === "'") inq = false;
    } else if (c === "'") { inq = true; cur += c; }
    else if (c === ",") { fields.push(cur); cur = ""; }
    else cur += c;
  }
  fields.push(cur);
  return fields;
}

function unquote(x) {
  x = x.trim();
  if (x === "NULL") return null;
  if (x.startsWith("'") && x.endsWith("'")) x = x.slice(1, -1);
  return x
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"')
    .replace(/\\n/g, "\n")
    .replace(/\\r/g, "")
    .replace(/\\\\/g, "\\");
}

/* ========================================================================
   Public API — same shape regardless of source
   ======================================================================== */
export async function getArticleBySlug(slug) {
  if (USE_SQL_FILE) {
    return applyOverrides(loadSqlDump().articles.find((a) => a.slug === slug) || null);
  }
  return applyOverrides(await dbGetArticleBySlug(slug));
}

export async function getAllArticles() {
  if (USE_SQL_FILE) {
    return [...loadSqlDump().articles]
      .sort((a, b) => String(b.published_date).localeCompare(String(a.published_date)) || b.id - a.id)
      .filter((a) => !REDIRECTED.has(a.slug))
      .map(applyOverrides);
  }
  return (await dbGetAllArticles()).filter((a) => !REDIRECTED.has(a.slug)).map(applyOverrides);
}

export async function getFaqs(articleId) {
  const rows = USE_SQL_FILE
    ? loadSqlDump().faqs.filter((f) => String(f.article_id) === String(articleId))
    : await dbGetFaqs(articleId);
  return rows.map((f) => ({ ...f, answer: removeUnheldClaims(f.answer) }));
}

// All valid article slugs — used to distinguish real internal links from broken
// ones while cleaning article bodies.
export async function getAllSlugs() {
  const rows = await getAllArticles();
  return new Set(rows.map((r) => r.slug));
}

// Every link target that resolves inside this app: article slugs plus the
// top-level route folders under app/(en)/(main). Used to classify links in bodies.
export async function getInternalOk() {
  const set = await getAllSlugs();
  try {
    const fs = require("fs");
    const path = require("path");
    for (const d of fs.readdirSync(path.join(process.cwd(), "app", "(en)", "(main)"), { withFileTypes: true })) {
      if (d.isDirectory() && !d.name.startsWith("[") && !d.name.startsWith(".")) set.add(d.name);
    }
  } catch {
    /* route directory not readable at runtime — slugs alone still work */
  }
  return set;
}

// File names in public/uploads. Article bodies reference images that were never
// uploaded (mostly "placeholder-…" names), and each one is a 404 a crawler
// reports. Returns null when the folder cannot be read, so nothing is stripped
// on a guess.
let _uploads;
export function getUploadFiles() {
  if (_uploads !== undefined) return _uploads;
  try {
    const fs = require("fs");
    const path = require("path");
    _uploads = new Set(fs.readdirSync(path.join(process.cwd(), "public", "uploads")));
  } catch {
    _uploads = null;
  }
  return _uploads;
}
