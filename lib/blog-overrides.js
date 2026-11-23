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

/**
 * The school has no Ministry of Ayush or Yoga Certification Board accreditation
 * (owner, Nov 2026), but posts in the database still claim one. The claim is
 * taken out as the row leaves lib/articles.js, so the body, the meta
 * description and the BlogPosting schema all lose it together. Only the claim
 * is matched: links citing the government's Ayurveda portal stay.
 */
const SP = "(?:\\s|&nbsp;)+";
const APOS = "(?:'|’|&rsquo;|&#39;|&#8217;)";
const TAGS = "(?:<\\/?(?:strong|b|em|span|a)\\b[^>]*>)*";
const MINISTRY = `${TAGS}(?:the${SP})?(?:India${APOS}s${SP})?${TAGS}Ministry${SP}of${SP}A+yush${TAGS}(?:,?${SP}(?:Government|Govt\\.?)${SP}of${SP}India)?`;
const YA = `((?:<a\\b[^>]*>\\s*)?Yoga${SP}Alliance(?:\\s*<\\/a>)?)`;
const CLAIM_RULES = [
  // "…-certified courses, accredited by Yoga Alliance and the Ministry, so…":
  // the sentence already names Yoga Alliance, so the whole aside goes.
  [new RegExp(`,${SP}accredited${SP}by${SP}${YA}${SP}and${SP}${MINISTRY}(?=,${SP}so\\b)`, "gi"), ""],
  // "accredited by Yoga Alliance and the Ministry": registered with the first.
  [
    new RegExp(`\\b(accredited)${SP}by${SP}${YA}${SP}(?:and|&amp;)${SP}${MINISTRY}`, "gi"),
    (m, verb, ya) => `${verb[0] === "A" ? "R" : "r"}egistered with ${ya}`,
  ],
  // "Yoga Alliance and the Ministry": just Yoga Alliance.
  [new RegExp(`${YA}${SP}(?:and|&amp;)${SP}${MINISTRY}`, "gi"), "$1"],
  // A sentence whose only subject is the board's registration.
  [new RegExp(`(?:^|(?<=[.>]))[^.<>]*Yoga${SP}Certification${SP}Board[^.<>]*(?:\\.|(?=<))`, "gi"), ""],
];

export function removeUnheldClaims(html) {
  if (!html || !/ayush|certification(?:\s|&nbsp;)+board/i.test(html)) return html;
  return CLAIM_RULES.reduce((out, [from, to]) => out.replace(from, to), String(html));
}

/** Returns the row with any correction applied. Never mutates the input. */
export function applyOverrides(input) {
  if (!input || !input.slug) return input;
  const content = removeUnheldClaims(input.content);
  const row = content === input.content ? input : { ...input, content };
  const tag = TITLE_TAGS[row.slug];
  const headline = HEADLINES[row.slug];
  if (!tag && !headline) return row;
  return { ...row, ...(tag ? { title_tag: tag } : {}), ...(headline ? { title: headline } : {}) };
}
