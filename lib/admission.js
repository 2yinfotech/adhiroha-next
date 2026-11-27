// Server-only data layer for the student admission panel.
//
// This is the Next.js port of the old PHP panel (_student-admission-panel):
// index.php (fee tables + wizard logic), get_batches.php, get_batch_details.php,
// get_room_availability.php and save_student.php. Fee numbers, the Sound Healing
// combo rules and the room-availability algorithm are carried over verbatim so
// the new panel quotes exactly what the old one quoted.
//
// Env: DB_HOST/DB_PORT/DB_USER/DB_PASSWORD/DB_NAME (REG_* accepted too, see
// lib/db-config.js), SMTP_*.
// Set ARTICLES_SOURCE=sqlfile to read from the bundled SQL dump (local dev).

import { siteDbConfig, openPool } from "@/lib/db-config";

const USE_SQL_FILE = process.env.ARTICLES_SOURCE === "sqlfile";

// Re-export the shared catalogue so API routes can import everything admission-
// related from this one module (the tables themselves live in admission-fees.js
// because the browser bundle needs them too).
export * from "./admission-fees";
import {
  COURSES, COURSE_TYPE_MAP, FEES, computeFees, gatewayBreakdown,
  DOUBLE_ROOMS, TRIPLE_ROOMS, MONTHS,
} from "./admission-fees";

/* ============================================================
   MySQL pool
   ============================================================ */
let _pool = null;
async function getPool() {
  if (_pool) return _pool;
  _pool = await openPool("admission", siteDbConfig());
  return _pool;
}

/* ============================================================
   Date helpers
   ============================================================ */
function ordinal(n) {
  const s = ["th", "st", "nd", "rd"], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
const MONTH_RE = new RegExp("(" + MONTHS.map((m) => m.slice(0, 3)).join("|") + ")[a-z]*", "i");

// Batch dates in the DB are stored pre-formatted (e.g. "1st July 2026"); fall
// back to parsing a real SQL date if a column ever holds one.
function normDate(d) {
  const s = String(d == null ? "" : d).trim();
  const mm = s.match(MONTH_RE);
  const yy = s.match(/(20\d{2})/);
  const dd = s.match(/^(\d{1,2})/);
  if (mm) {
    const abbr = mm[1].slice(0, 3).toLowerCase();
    const month = MONTHS.find((m) => m.slice(0, 3).toLowerCase() === abbr) || "";
    return { display: s, month, year: yy ? yy[1] : "", day: dd ? Number(dd[1]) : 0 };
  }
  const dt = new Date(s);
  if (!isNaN(dt)) {
    return {
      display: `${ordinal(dt.getUTCDate())} ${dt.toLocaleString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })}`,
      month: MONTHS[dt.getUTCMonth()],
      year: String(dt.getUTCFullYear()),
      day: dt.getUTCDate(),
    };
  }
  return { display: s, month: "", year: "", day: 0 };
}

// Abbreviates a formatted date range for storage in `bookings.b_month`, matching
// formatDateRange() in the old index.php ("1st Jul 2026 - 24th Jul 2026"). The
// admin reports parse this shape, so the odd 4-letter "Sept" is kept verbatim.
const SHORT_MONTHS = {
  January: "Jan", February: "Feb", March: "Mar", April: "Apr",
  May: "May", June: "Jun", July: "Jul", August: "Aug",
  September: "Sept", October: "Oct", November: "Nov", December: "Dec",
};
export function shortDateRange(range) {
  if (!range) return "N/A";
  return range
    .split(" - ")
    .map((part) => {
      const p = part.trim().split(" ");
      if (p.length !== 3) return part.trim();
      const month = p[1].replace(/[^a-zA-Z]/g, "");
      return `${p[0]} ${SHORT_MONTHS[month] || month} ${p[2]}`;
    })
    .join(" - ");
}

/* ============================================================
   Batches (ported from get_batches.php)
   ============================================================ */
export async function getBatches(course) {
  const c = COURSES[course];
  if (!c) return [];
  let rows;
  if (USE_SQL_FILE) {
    rows = loadTable(c.table).filter((r) => (c.type ? r.t_type === c.type : true));
  } else {
    const pool = await getPool();
    const sql = c.type
      ? "SELECT t_id,t_sdate,t_cdate,b_status FROM `" + c.table + "` WHERE t_type=? ORDER BY t_id"
      : "SELECT t_id,t_sdate,t_cdate,t_month FROM `" + c.table + "` ORDER BY t_id";
    [rows] = await pool.query(sql, c.type ? [c.type] : []);
  }
  return rows.map((r) => {
    const s = normDate(r.t_sdate), e = normDate(r.t_cdate);
    return {
      id: r.t_id,
      month: s.month,
      year: s.year,
      day: s.day,
      monthYear: (s.month + " " + s.year).trim(),
      start_date: s.display,
      end_date: e.display,
      date_range: s.display + " - " + e.display,
      status: r.b_status || r.t_month || "",
      // Sound Healing batches starting on the 1st are priced a tier higher.
      isFirstBatch: s.day === 1,
    };
  });
}

// Picks the Sound Healing batch that pairs with a main-course batch.
// From fetchSoundHealingBatch() in index.php: same month/year as the main course
// start, except 300 Hour YTTC which pairs with the *previous* month.
export async function getComboSoundHealingBatch(mainCourse, mainBatch) {
  const batches = await getBatches("Sound Healing");
  if (!batches.length) return null;

  let targetMonth = mainBatch?.month ? MONTHS.indexOf(mainBatch.month) : -1;
  const targetYear = mainBatch?.year ? Number(mainBatch.year) : null;
  if (targetMonth >= 0 && COURSE_TYPE_MAP[mainCourse] === "300") targetMonth -= 1;

  let picked = null;
  if (targetMonth >= 0 && targetYear) {
    picked = batches.find(
      (b) => MONTHS.indexOf(b.month) === targetMonth && Number(b.year) === targetYear && b.status !== "sold"
    );
  }
  return picked || batches.find((b) => b.status !== "sold") || batches[0];
}

/* ============================================================
   Room availability (ported from get_room_availability.php)
   ============================================================ */
// December and January put men in triple rooms only. Kept as a named constant
// so the rule is visible rather than buried in a condition.
const MALE_TRIPLE_ONLY_MONTHS = ["December", "January"];

export async function getRoomAvailability(month, gender) {
  month = month ? month.charAt(0).toUpperCase() + month.slice(1).toLowerCase() : "";
  if (!MONTHS.includes(month) || !["male", "female"].includes(gender)) {
    return { availableRooms: [], doubleSharingBooked: true, tripleSharingBooked: true, unavailableReason: { double: "", triple: "" } };
  }
  let rooms;
  if (USE_SQL_FILE) {
    rooms = loadTable("rooms_name").map((r) => ({ ro_name: r.ro_name, occupants: r[month] || "" }));
  } else {
    const pool = await getPool();
    // rooms_name has one column per month, but only up to the point the DB was
    // last extended (currently through October). A batch in a month with no
    // column yet (e.g. November/December) simply has no bookings, so every room
    // is available — query the column only when it exists, otherwise treat the
    // month as empty rather than letting "Unknown column" crash to both-booked.
    const [cols] = await pool.query(
      "SELECT COLUMN_NAME FROM information_schema.COLUMNS " +
        "WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'rooms_name' AND COLUMN_NAME = ?",
      [month]
    );
    if (cols.length) {
      const [rows] = await pool.query("SELECT ro_name, `" + month + "` AS occupants FROM rooms_name");
      rooms = rows;
    } else {
      rooms = [];
    }
  }

  const occupancy = {}, withMales = new Set(), withFemales = new Set();
  for (const row of rooms) {
    const base = String(row.ro_name).replace(/-[A-Z]$/, "");
    const students = row.occupants ? String(row.occupants).split(",") : [];
    occupancy[base] = (occupancy[base] || 0) + students.length;
    for (const s of students) {
      if (s.includes("-M")) withMales.add(base);
      if (s.includes("-F")) withFemales.add(base);
    }
  }

  let available = [];
  for (const room of [...new Set([...DOUBLE_ROOMS, ...TRIPLE_ROOMS])]) {
    const count = occupancy[room] || 0;
    if (gender === "male" && withFemales.has(room)) continue;
    if (gender === "female" && withMales.has(room)) continue;
    if (DOUBLE_ROOMS.includes(room) && count < 2) available.push(room);
    if (TRIPLE_ROOMS.includes(room) && count < 3) available.push(room);
  }

  let doubleFull = !available.some((r) => DOUBLE_ROOMS.includes(r));
  let tripleFull = !available.some((r) => TRIPLE_ROOMS.includes(r));

  // Men are housed differently in the winter batches: over December and January
  // they go into triple rooms and double sharing is not offered at all. Outside
  // those two months the older rule applies, where a triple only opens to a man
  // once another man is already in one.
  // Badge text for an option that is switched off. Only set when the option is
  // closed by policy: "Fully booked" is the default and would be a lie here,
  // since the double rooms in these months are empty, just not on offer.
  let unavailableReason = { double: "", triple: "" };
  if (gender === "male") {
    if (MALE_TRIPLE_ONLY_MONTHS.includes(month)) {
      doubleFull = true;
      unavailableReason.double = "Not available";
      available = available.filter((r) => TRIPLE_ROOMS.includes(r));
      // Genuine capacity still decides: if every triple is taken, it is taken.
      tripleFull = !available.length;
    } else if (!TRIPLE_ROOMS.some((r) => withMales.has(r))) {
      tripleFull = true;
      available = available.filter((r) => DOUBLE_ROOMS.includes(r));
    }
  }

  return {
    availableRooms: [...new Set(available)],
    doubleSharingBooked: doubleFull,
    tripleSharingBooked: tripleFull,
    unavailableReason,
  };
}

/* ============================================================
   Booking codes
   ============================================================ */
// 11-char alphanumeric code, same shape as generateStudentCode() in index.php.
export function generateStudentCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let out = "";
  for (let i = 0; i < 11; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
  return out;
}

/* ============================================================
   Save a booking (ported from save_student.php)
   ============================================================
   Every column in `bookings` is NOT NULL with no default, so all of them are
   written explicitly — the PHP used the string "n/a" for unknowns and we keep
   that so existing admin reports keep parsing.
*/
const BOOKING_COLS = [
  "b_name","b_gender","b_country","b_number","b_email","b_course","b_acco","b_ramount",
  "b_balance","b_city","b_month","bmonth_y","room_no","b_code","b_location","b_status",
  "b_stime","b_mail","a_paid","p_method","r_no","b_remarks","b_reg","b_inv","b_check_inv",
  "b_source","c_form","c_name","b_ref_code",
];

function nowStamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

export async function saveBooking(d) {
  const row = {
    b_name: d.name || "",
    b_gender: d.gender || "",
    b_country: d.country || "",
    b_number: d.number || "",
    b_email: d.email || "",
    b_course: d.course || "",
    b_acco: d.acco || "Triple Sharing",
    b_ramount: String(d.ramount ?? 0),
    b_balance: String(d.balance ?? 0),
    b_city: d.city || "",
    b_month: d.month || "",
    bmonth_y: d.monthYear || "N/A",
    room_no: d.room || "N/A",
    b_code: d.code || generateStudentCode(),
    b_location: d.location || "Rishikesh",
    b_status: d.status || "pending",
    b_stime: nowStamp(),
    b_mail: "1",
    a_paid: d.paid != null ? String(d.paid) : "n/a",
    p_method: d.method || "n/a",
    r_no: d.receipt || "n/a",
    b_remarks: d.remarks || "n/a",
    b_reg: d.reg || "n/a",
    b_inv: "0",
    b_check_inv: "0",
    b_source: d.source || "website",
    c_form: "Not-Uploaded",
    c_name: "",
    b_ref_code: d.refCode || "",
  };
  if (USE_SQL_FILE) return { id: 0, code: row.b_code, dryRun: true }; // no writes in local dev
  const pool = await getPool();
  const [res] = await pool.query(
    "INSERT INTO bookings (" + BOOKING_COLS.join(",") + ") VALUES (" + BOOKING_COLS.map(() => "?").join(",") + ")",
    BOOKING_COLS.map((c) => row[c])
  );
  return { id: res.insertId, code: row.b_code };
}

// Update the accommodation and amounts on rows that were saved before the
// student had chosen a room. Bookings are now written at the end of step 1, so
// the sharing type and the per-student split only become known on step 2.
// `students` is optional and positional — students[i] patches ids[i], so a typo
// corrected by stepping back through the wizard reaches the saved row too.
export async function updateBookingSelection(ids, { acco, room, ramount, balance, remarks, students = [] }) {
  const list = (Array.isArray(ids) ? ids : [ids]).filter(Boolean);
  if (USE_SQL_FILE || !list.length) return { ok: true, dryRun: true };

  const shared = [];
  const sharedVals = [];
  if (acco) { shared.push("b_acco=?"); sharedVals.push(acco); }
  if (room) { shared.push("room_no=?"); sharedVals.push(room); }
  if (ramount != null) { shared.push("b_ramount=?"); sharedVals.push(String(ramount)); }
  if (balance != null) { shared.push("b_balance=?"); sharedVals.push(String(balance)); }
  if (remarks) { shared.push("b_remarks=?"); sharedVals.push(remarks); }

  const pool = await getPool();
  const perRow = {
    b_name: "name", b_gender: "gender", b_email: "email", b_number: "number",
    b_country: "country", b_city: "city", b_source: "source", b_ref_code: "refCode",
  };

  for (const [i, id] of list.entries()) {
    const sets = [...shared];
    const vals = [...sharedVals];
    const s = students[i];
    if (s) {
      for (const [col, key] of Object.entries(perRow)) {
        if (String(s[key] ?? "").trim()) { sets.push(`${col}=?`); vals.push(String(s[key]).trim()); }
      }
    }
    if (!sets.length) continue;
    await pool.query(`UPDATE bookings SET ${sets.join(",")} WHERE b_id=?`, [...vals, id]);
  }
  return { ok: true };
}

// Mark saved bookings as confirmed once a payment is verified.
//
// The row is written exactly the way the admin panel writes a booking entered
// by hand (owner's instruction, 2026-11-28), because the admin panel lists and
// works on those: b_status "Confirmed", b_source "Manual", and "null" in
// a_paid / b_inv / b_check_inv, "n/a" in p_method / r_no. The gateway, amount
// and payment id are therefore not stored on the row; they go into the ops
// notification instead (see sendAdmissionMail's `payment`).
//
// It also adds the student to the `students` table, which the admin panel
// otherwise fills in by hand on confirmation.
export async function markBookingsPaid(ids, { course, acco, room, balance }) {
  const list = (Array.isArray(ids) ? ids : [ids]).filter(Boolean);
  if (USE_SQL_FILE || !list.length) return { ok: true, dryRun: true };
  const pool = await getPool();
  const sets = [
    "b_status='Confirmed'", "a_paid='null'", "p_method='n/a'", "r_no='n/a'",
    "b_inv='null'", "b_check_inv='null'", "b_source='Manual'", "c_form='Not-Uploaded'",
  ];
  const vals = [];
  // Manual rows carry the short course name ("Sound Healing TTC"), not the
  // panel's internal key ("Sound Healing").
  const short = COURSES[course]?.short;
  if (short) { sets.push("b_course=?"); vals.push(short); }
  if (acco) { sets.push("b_acco=?"); vals.push(acco); }
  if (room) { sets.push("room_no=?"); vals.push(room); }
  if (balance != null) { sets.push("b_balance=?"); vals.push(String(+(+balance).toFixed(2))); }
  const inList = list.map(() => "?").join(",");
  await pool.query(`UPDATE bookings SET ${sets.join(",")} WHERE b_id IN (${inList})`, [...vals, ...list]);

  // One students row per booking, copied from the row just confirmed. The
  // NOT EXISTS makes it safe to run twice (a retried verify or capture).
  await pool.query(
    `INSERT INTO students
       (s_name,s_gender,s_email,s_whatsapp,s_country,s_course,s_accom,s_rfees,s_bfees,
        s_bid,s_month,s_year,s_regdate,s_welcome,ref_mail_sent)
     SELECT b.b_name,b.b_gender,b.b_email,b.b_number,b.b_country,b.b_course,b.b_acco,
        b.b_ramount,b.b_balance,b.b_id,
        SUBSTRING_INDEX(b.bmonth_y,' ',1),SUBSTRING_INDEX(b.bmonth_y,' ',-1),
        b.b_stime,'',0
       FROM bookings b
      WHERE b.b_id IN (${inList})
        AND NOT EXISTS (SELECT 1 FROM students s WHERE s.s_bid = CAST(b.b_id AS CHAR))`,
    list
  );
  return { ok: true };
}

/** Write the allocated room onto the booking rows, once it has one. */
export async function setBookingRoom(ids, room) {
  const list = (Array.isArray(ids) ? ids : [ids]).filter(Boolean);
  if (USE_SQL_FILE || !list.length || !room) return { ok: true, dryRun: true };
  const pool = await getPool();
  await pool.query(
    `UPDATE bookings SET room_no=? WHERE b_id IN (${list.map(() => "?").join(",")})`,
    [room, ...list]
  );
  return { ok: true };
}

/**
 * The room the school allocated, read back from the booking.
 *
 * The student no longer picks a room and the panel no longer sends one, so the
 * payment routes cannot take it from the request body — they read it from the
 * row that step 2 already wrote. The ashram's own notification needs it; the
 * student's confirmation deliberately does not carry it.
 */
export async function getBookingRoom(ids) {
  const list = (Array.isArray(ids) ? ids : [ids]).filter(Boolean);
  if (USE_SQL_FILE || !list.length) return "";
  try {
    const pool = await getPool();
    const [rows] = await pool.query(
      `SELECT room_no FROM bookings WHERE b_id IN (${list.map(() => "?").join(",")}) LIMIT 1`,
      list
    );
    const room = rows?.[0]?.room_no || "";
    return room && room !== "N/A" ? room : "";
  } catch {
    // A notification without the room beats a failed payment confirmation.
    return "";
  }
}

/* ============================================================
   Notification email (ported from the PHPMailer block in save_student.php)
   ============================================================ */
const esc = (s) => String(s ?? "").replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]));

export async function sendAdmissionMail({ students, course, batch, acco, room, fees, addOns = [], stage = "started", payment = null }) {
  const user = process.env.SMTP_USER || "info@adhiroha.com";
  const pass = process.env.SMTP_PASS;
  if (!pass) return { ok: false, error: "mail_not_configured" };

  const nodemailer = (await import("nodemailer")).default;
  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const lead = students[0] || {};
  const paid = stage === "paid";
  const subject = paid
    ? `${lead.name} — Registration PAID on adhiroha.com`
    : `${lead.name} Started Registration on adhiroha.com`;

  const rows = (pairs) =>
    pairs.map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#8a8078;white-space:nowrap"><b>${esc(k)}</b></td><td style="padding:6px 0">${esc(v)}</td></tr>`).join("");

  const studentTables = students
    .map(
      (s, i) => `
      <h3 style="font-family:sans-serif;color:#2c2723;margin:22px 0 6px">Student #${i + 1}</h3>
      <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
        ${rows([
          ["Name", s.name], ["Gender", s.gender], ["Email", s.email], ["WhatsApp", s.number],
          ["Country", s.country], ["City", s.city], ["Heard via", s.source || "website"],
          ["Referral code", s.refCode || "—"], ["Booking code", s.code || "—"],
        ])}
      </table>`
    )
    .join("");

  const html = `
    <h2 style="font-family:sans-serif;color:#2c2723">${esc(paid ? "Registration paid" : "New registration started")} on adhiroha.com</h2>
    <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
      ${rows([
        ["Course", course + (addOns?.length ? " + " + addOns.join(" + ") : "")],
        ["Batch", batch?.date_range || "—"],
        ["Accommodation", acco + (room && room !== "N/A" ? ` — ${room}` : "")],
        ["Students", String(students.length)],
        ["Total fees", `EUR ${fees?.total ?? "—"}`],
        ["Registration fee", `EUR ${fees?.reg ?? "—"}`],
        ["Balance on arrival", `EUR ${fees?.balance ?? "—"}`],
        ["Status", paid ? "PAID" : "Pending payment"],
        // The booking row no longer stores the gateway or payment id (it is
        // written like a manual entry), so this mail is where they are kept.
        ...(payment ? [
          ["Paid via", payment.method],
          ["Amount charged", `EUR ${payment.amount}`],
          ["Payment ID", payment.id],
        ] : []),
      ])}
    </table>
    ${studentTables}`;

  try {
    await transporter.sendMail({
      from: `"Adhiroha Yoga Centre" <${user}>`,
      // Admission notifications go to the ops inbox, not the public info@ address.
      to: process.env.ADMISSION_NOTIFY_TO || "2yinfotech@gmail.com",
      replyTo: lead.email || user,
      subject,
      html,
    });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: String(e?.message || e) };
  }
}

// "Admission Confirmed" mail, sent to the student once payment is verified.
//
// This is the same mail the office sends by hand from the admin panel (copied
// from info@adhiroha.com's Sent folder, Nov 2026), so a website booking now gets
// it straight away instead of waiting for someone to send it. Two deliberate
// differences from the hand-sent copy: the signature line no longer claims
// "Ministry of Ayush, Govt. of INDIA" (the school holds no Ayush accreditation),
// and the room number is never mentioned (students are not told their room).
const ADMISSION_MAIL = {
  yttc: {
    path: "yogic path",
    arrive: (start, d) => `You are advised to reach a day before the opening of the program on ${d(start, -1)} to begin your yogic journey in a planned and better manner.`,
    leave: "post breakfast",
    welcome: "3 Weeks before your course begins",
    pickupDays: 11,
    pickup: "at no additional cost",
    extraStay: true,
    signoff: "Best Wishes,<br>The Adhiroha Team",
  },
  sound: {
    path: "path",
    arrive: (start, d) => `You are advised to reach in the morning of ${d(start, 0)} itself before noon time, to begin your journey in a planned and better manner.`,
    leave: "around noon time",
    welcome: "9 days before your course begins",
    pickupDays: 4,
    pickup: "if required",
    extraStay: false,
    signoff: "Warm Wishes,<br>Team Adhiroha",
  },
};

const LONG_COURSE = {
  "200 Hour YTTC": "200 Hour Yoga Teacher Training Course",
  "300 Hour YTTC": "300 Hour Yoga Teacher Training Course",
  "500 Hour YTTC": "500 Hour Yoga Teacher Training Course",
  "Sound Healing": "Sound Healing TTC",
};

// "1st Dec 2026", shifted by `days`. Uses the same short months as b_month.
function batchDay(display, days = 0) {
  const n = normDate(display);
  const m = MONTHS.indexOf(n.month);
  if (m < 0 || !n.year || !n.day) return display;
  const dt = new Date(Date.UTC(Number(n.year), m, n.day + days));
  return `${ordinal(dt.getUTCDate())} ${SHORT_MONTHS[MONTHS[dt.getUTCMonth()]]} ${dt.getUTCFullYear()}`;
}

export function admissionConfirmedMail({ student, course, batch, acco }) {
  const t = course === "Sound Healing" ? ADMISSION_MAIL.sound : ADMISSION_MAIL.yttc;
  const longName = LONG_COURSE[course] || course;
  const shortName = COURSES[course]?.short || course;
  const first = String(student?.name || "").trim().split(/\s+/)[0] || "Friend";
  const start = batch?.start_date || "";
  const end = batch?.end_date || "";
  const range = shortDateRange(batch?.date_range || "");

  const html = `
<p>
Aum Namaha Shivaya! <br> <br>
Dear ${esc(first)}, <br> <br>
Welcome to Adhiroha! Your journey on this transformative ${t.path} has truly begun with your decision to join us for our ${esc(longName)}. We confirm your admission and look forward to supporting you every step of the way.
</p>
<p style="text-align:left;">
  <strong>Batch Date:</strong> <br>
  <span>${esc(range)}</span>
  <br>
  <strong>Course:</strong> <br>
  <span>${esc(shortName)}</span>
  <br>
  <strong>Accommodation Type:</strong> <br>
  <span>${esc(acco)}</span>
  <br>
  <strong>Location:</strong> <br>
  <span>Adhiroha, Rishikesh</span>
</p>
<p>
The program will commence on the ${esc(batchDay(start))}. ${esc(t.arrive(start, batchDay))} You will be free to leave on ${esc(batchDay(end))}, ${t.leave}.
<br> <br>
Our admission and check-in process is designed to be completely hassle-free and stress-free. All you need to do is relax and ensure you promptly read and respond to any communication, whether via email or WhatsApp. We will reach out to you regularly to coordinate every detail.
<br> <br>
You will receive a welcome email ${t.welcome} to help you prepare for your stay. After ${esc(batchDay(start, -t.pickupDays))}, our team will get in touch to arrange your pickup from Dehradun Airport, ${t.pickup}.
${t.extraStay ? `<br> <br>
If you plan to arrive earlier, simply inform the team, and we will help organise your extended stay in the facility. The charges for the same are separate, which is Euros 25 for triple sharing and Euros 36 for double sharing, including all meals.` : ""}
<br> <br>
Looking forward to see you!
</p>
<p style="margin-bottom:0px;text-align:justify;letter-spacing:0.5px;">${t.signoff}</p>
<div>
  <a href="https://adhiroha.com">Website</a> |
  <a href="https://instagram.com/adhiroha.yoga.centre"> Instagram</a> |
  <a href="https://facebook.com/adhirohayogacentre"> Facebook</a> |
  <a href="https://youtube.com/@Adhiroha"> Youtube</a> |
  <a href="https://api.whatsapp.com/send?phone=919999048900">WhatsApp</a>
</div>
<p style="text-align:justify;margin-top:0px;letter-spacing:0.5px;"><strong style="color: rgb(0, 102, 102);">Adhiroha</strong> - a host to over 3000+ graduates to <strong style="color: rgb(0, 102, 102);">explore Self-discovery</strong>! An exquisite haven of an <strong style="color: rgb(0, 102, 102);">Expansive 3-acre Ashram</strong> amidst lush green mountains, <strong style="color: rgb(0, 102, 102);">Natural Water Streams</strong> within the campus, <strong style="color: rgb(0, 102, 102);">Premium Residences</strong>, <strong style="color: rgb(0, 102, 102);">World-class Yogashalas</strong> &amp; a team of <strong style="color: rgb(0, 102, 102);">Expert Yogacharyas</strong>! <strong style="color: rgb(0, 102, 102);">RATED #1 Yoga School in India</strong></p>
<img src="https://admin.adhiroha.com/img/signature-mail-2026.jpg" alt="Adhiroha">
`;
  return {
    subject: `Admission Confirmed - ${longName} - Adhiroha, Rishikesh. India`,
    html,
  };
}

export async function sendStudentConfirmation({ student, course, batch, acco }) {
  const user = process.env.SMTP_USER || "info@adhiroha.com";
  const pass = process.env.SMTP_PASS;
  if (!pass || !student?.email) return { ok: false, error: "mail_not_configured" };

  const nodemailer = (await import("nodemailer")).default;
  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port, secure: port === 465, auth: { user, pass },
  });

  const { subject, html } = admissionConfirmedMail({ student, course, batch, acco });
  try {
    await transporter.sendMail({
      from: `"Adhiroha Yoga Centre" <${user}>`,
      to: `"${String(student.name || "").replace(/"/g, "")}" <${student.email}>`,
      // The office keeps a copy, as with the hand-sent mail.
      cc: user,
      replyTo: user,
      subject,
      html,
    });
    return { ok: true };
  } catch (e) {
    return { ok: false, error: String(e?.message || e) };
  }
}

/* ============================================================
   SQL-dump fallback parser (dev only)
   ============================================================ */
let _dump = null;
function loadDump() {
  if (_dump) return _dump;
  const fs = require("fs");
  const path = require("path");
  _dump = fs.readFileSync(path.join(process.cwd(), "u511577297_adhiroha_clean.sql"), "utf8");
  return _dump;
}
const _tableCache = {};
function loadTable(name) {
  if (_tableCache[name]) return _tableCache[name];
  const sql = loadDump();
  const m = new RegExp("CREATE TABLE `" + name + "` \\(([\\s\\S]*?)\\n\\)").exec(sql);
  const cols = m ? [...m[1].matchAll(/`([a-zA-Z_]+)`/g)].map((x) => x[1]) : [];
  const out = [];
  const re = new RegExp("INSERT INTO `" + name + "` \\([^)]*\\) VALUES\\s*([\\s\\S]*?);\\s*\\n", "g");
  let ins;
  while ((ins = re.exec(sql)) !== null) {
    for (const tuple of splitValues(ins[1])) {
      const f = parseFields(tuple);
      const o = {};
      cols.forEach((c, i) => (o[c] = unquote(f[i])));
      out.push(o);
    }
  }
  _tableCache[name] = out;
  return out;
}
function splitValues(s) {
  const rows = []; let d = 0, cur = "", q = false, e = false;
  for (let i = 0; i < s.length; i++) { const c = s[i];
    if (q) { cur += c; if (e) e = false; else if (c === "\\") e = true; else if (c === "'") q = false; }
    else if (c === "'") { q = true; cur += c; }
    else if (c === "(") { if (d === 0) cur = ""; else cur += c; d++; }
    else if (c === ")") { d--; if (d === 0) rows.push(cur); else cur += c; }
    else if (d > 0) cur += c;
  }
  return rows;
}
function parseFields(row) {
  const f = []; let cur = "", q = false, e = false;
  for (const c of row) {
    if (q) { cur += c; if (e) e = false; else if (c === "\\") e = true; else if (c === "'") q = false; }
    else if (c === "'") { q = true; cur += c; }
    else if (c === ",") { f.push(cur); cur = ""; }
    else cur += c;
  }
  f.push(cur); return f;
}
function unquote(x) {
  if (x == null) return null;
  x = x.trim();
  if (x === "NULL") return null;
  if (x.startsWith("'") && x.endsWith("'")) x = x.slice(1, -1);
  return x.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, "\n").replace(/\\r/g, "").replace(/\\\\/g, "\\");
}
