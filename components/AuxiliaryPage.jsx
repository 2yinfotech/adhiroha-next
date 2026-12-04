import ArticleScripts from "@/components/ArticleScripts";
import { DRAWER_HTML, FOOTER_HTML, HEADER_HTML } from "@/components/chrome";
import "./chrome.css";
import styles from "./AuxiliaryPage.module.css";
import StaticHtml from "@/components/StaticHtml";

/** Shared shell for the informational footer pages. */
export default function AuxiliaryPage({ eyebrow, title, description, children }) {
  return (
    <>
      <section className={styles.hero}>
        <img
          className={styles.heroImage}
          src="/uploads/rishikesh-2.webp"
          alt="Morning yoga practice in Rishikesh"
          width="1400"
          height="967"
          fetchPriority="high"
        />
        <div className={styles.heroShade} />
        <StaticHtml html={HEADER_HTML} />
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1>{title}</h1>
          <p className={styles.heroCopy}>{description}</p>
        </div>
      </section>
      <StaticHtml html={DRAWER_HTML} />
      <main className={styles.page}>{children}</main>
      <StaticHtml html={FOOTER_HTML} />
      <ArticleScripts />
    </>
  );
}
