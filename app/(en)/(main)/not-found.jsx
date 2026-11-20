import "./blog/[slug]/styles.css";
import "./not-found.css";
import { HEADER_HTML, DRAWER_HTML, FOOTER_HTML } from "@/components/chrome";
import ArticleScripts from "@/components/ArticleScripts";

/**
 * The site's 404. It used to be Next.js's bare "This page could not be found",
 * with no header, no footer and no way back in, so a visitor who followed a
 * dead link left the site.
 *
 * Rendered for every notFound() under (main): unknown single-segment URLs (the
 * legacy-article route), unknown /blog/<slug>/ posts, and any deeper unknown
 * path via the [...missing] catch-all beside this file.
 */
export const metadata = {
  title: "Page Not Found | Adhiroha Yoga School",
  robots: { index: false, follow: true },
};

const LINKS = [
  ["/200-hour-yoga-teacher-training-course-rishikesh/", "200 Hour Yoga Teacher Training", "Foundation course, RYS 200"],
  ["/300-hour-yoga-teacher-training-course-rishikesh/", "300 Hour Yoga Teacher Training", "Advanced course, RYS 300"],
  ["/500-hour-yoga-teacher-training-course-rishikesh/", "500 Hour Yoga Teacher Training", "Complete course, RYS 500"],
  ["/blogs/", "Yoga Journal", "Articles on practice, philosophy and training"],
  ["/adhiroha-reviews/", "Student Reviews", "Graduates in their own words"],
  ["/contact-us/", "Contact Us", "Ask us anything about the courses"],
];

export default function NotFound() {
  return (
    <>
      <section className="c-hero">
        <img
          className="u-img"
          src="/img/remote/img_shiva-adhiroha.webp"
          alt="The Shiva statue in the Adhiroha school gardens, Rishikesh"
          width="1500"
          height="1000"
          loading="eager"
        />
        <div dangerouslySetInnerHTML={{ __html: HEADER_HTML }} />
        <div dangerouslySetInnerHTML={{ __html: DRAWER_HTML }} />
        <div className="c-hero-inner art-hero">
          <div>
            <span className="kicker">Error 404</span>
            <h1>This page has moved or no longer exists</h1>
            <div className="art-meta">
              <span>The link may be out of date. Everything below is live.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pad">
        <div className="wrap">
          <ul className="nf-grid">
            {LINKS.map(([href, title, sub]) => (
              <li key={href}>
                <a href={href}>
                  <b>{title}</b>
                  <span>{sub}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="nf-home">
            <a href="/">Back to the homepage</a>
            <span aria-hidden="true"> · </span>
            <a href="https://wa.me/919999048900" target="_blank" rel="noopener noreferrer">
              Ask us on WhatsApp
            </a>
          </p>
        </div>
      </section>

      <div dangerouslySetInnerHTML={{ __html: FOOTER_HTML }} />
      <ArticleScripts />
    </>
  );
}
