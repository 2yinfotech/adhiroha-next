/**
 * Corrections to blog rows, applied as they leave lib/articles.js.
 *
 * The posts live in the live MySQL `articles` table, which the old PHP admin
 * still edits. Fixing titles there would be overwritten or lost the next time
 * someone saves a post from that admin, so the corrections live here, in the
 * repo, where they are reviewed and survive.
 *
 * TITLE_TAGS: the <title> / og:title. An SEO audit (Nov 2026) found six groups
 * of posts sharing one title, 20 pages in all, each competing with its siblings
 * for the same query. Every post below now has a title of its own.
 *
 * HEADLINES: the visible <h1> (the `title` column). Two headlines overclaimed
 * ("Beat" stiffness, "What Science Actually Says") while their <title> was
 * already the softer wording; the H1 now matches it.
 */
export const TITLE_TAGS = {
  "Traditional-Modern-Yoga": "Traditional vs Modern Yoga Teacher Training | Adhiroha",
  "How-to-Choose": "How to Choose a Yoga Teacher Training | Adhiroha",
  "The-Honest-Truth": "Yoga and Mental Health: When It's Not Enough",
  "Hatha-Vinyasa-Ashtanga-Yin": "Hatha vs Vinyasa vs Ashtanga vs Yin | Adhiroha",
  "Complete-Guide-to-Yoga-Practice-in-India": "Guide to Yoga Practice in India | Adhiroha",
  "Yoga-for-Focus": "Yoga for Focus and Mental Clarity | Adhiroha",
  "instructors-guided-harmony-optimising-our-yoga-training-experience":
    "Getting the Most From Yoga Teacher Training | Adhiroha",
  "breathing-relaxation": "Breathing and Relaxation for Insomnia | Adhiroha",
  "breathing-techniques-spinal-relaxation-back-pain": "Breathing Techniques for Back Pain Relief | Adhiroha",
  "yoga-for-stress-and-anxiety": "Yoga for Stress and Anxiety | Adhiroha",
  "yoga-for-stress-management-find-your-calm-in-2026": "Yoga for Stress Management: Find Your Calm | Adhiroha",
  "limitations-of-yoga-in-treating-sleep-disorders": "Limits of Yoga in Treating Sleep Disorders | Adhiroha",
  "How-Sleep-Affects": "How Sleep Affects Mental Health | Adhiroha",
  "Yoga-for-Insomnia": "Yoga for Insomnia and Sleep Deprivation | Adhiroha",
  "yoga-or-healthy-and-happy-life-holistic-approach-to-well-neing": "Yoga for a Healthy and Happy Life | Adhiroha",
  "pregnancy-yoga-complete-guide": "Pregnancy Yoga: Safe Practice by Trimester | Adhiroha",
  "yoga-asanas-lower-back-pain-relief": "Yoga Poses for Lower Back Pain Relief | Adhiroha",
  "Ultimate-Yoga-Guide": "Yoga for Better Sleep and Deep Rest | Adhiroha",
  "evening-bedtime-yoga-practices-sleep": "Evening and Bedtime Yoga for Sleep | Adhiroha",
  // /blog/Evening-Bedtime/ is not listed: it 301s to the post above
  // (next.config.mjs), so its title is never served.
};

export const HEADLINES = {
  "aging-myths-exercise-yoga-seniors": "Aging Myths About Exercise and Yoga: What Actually Holds True",
  "yoga-for-joint-mobility-flexibility-age": "Yoga for Joint Mobility: Ease Age-Related Stiffness Naturally",
};

/** Slugs that 301 elsewhere (next.config.mjs). Kept out of every listing. */
export const REDIRECTED = new Set(["Evening-Bedtime"]);

/** Returns the row with any correction applied. Never mutates the input. */
export function applyOverrides(row) {
  if (!row || !row.slug) return row;
  const tag = TITLE_TAGS[row.slug];
  const headline = HEADLINES[row.slug];
  if (!tag && !headline) return row;
  return { ...row, ...(tag ? { title_tag: tag } : {}), ...(headline ? { title: headline } : {}) };
}
