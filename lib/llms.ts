/**
 * Plain-text summaries of the site for AI assistants (https://llmstxt.org):
 *   /llms.txt       — what TrueFit is, key facts and links to every page
 *   /llms-full.txt  — the full feature and FAQ content in one file
 * Both are generated from content.ts, so they never drift from the pages.
 */
import { aiAssistant, allFaqs, comparison, extras, faqGroups, features, pricing } from "./content";
import { absoluteUrl, hasRealContact, site } from "./site";

const keyFacts = () => [
  `- What it is: an Android app for running a tailor shop (tailoring business management).`,
  `- Who it's for: tailor shops and stitching businesses, from a single tailor to shops with several tailors and helpers.`,
  `- Platform: Android. There is no iPhone version yet.`,
  `- Languages: English, Hindi and Gujarati (the whole app, plus WhatsApp messages to clients).`,
  `- Price: ${pricing.label.toLowerCase()} (${pricing.price}). Paid plans may come later, with advance notice.`,
  `- Offline: works without internet and syncs to a cloud backup when back online.`,
  `- WhatsApp: opens WhatsApp with a ready message (order ready, bill summary, payment reminder); the shop owner presses send.`,
  `- Payments: records cash and UPI payments; it does not collect or transfer money.`,
  `- AI voice assistant: ${aiAssistant.status.toLowerCase()}, not available yet.`,
  `- How to get it: join the waitlist at ${absoluteUrl("/#join")}.`,
  `- Information last reviewed: ${site.lastUpdated}.`,
];

export function llmsTxt() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.longDescription}`,
    "",
    "## Key facts",
    "",
    ...keyFacts(),
    "",
    "## Features",
    "",
    ...features.map((f) => `- [${f.name}](${absoluteUrl(`/features/${f.slug}`)}): ${f.summary}`),
    "",
    "## Pages",
    "",
    `- [Home](${absoluteUrl("/")}): overview of TrueFit and the waitlist`,
    `- [All features](${absoluteUrl("/features")}): every feature on one page`,
    `- [Pricing](${absoluteUrl("/pricing")}): ${pricing.label}`,
    `- [FAQ](${absoluteUrl("/faq")}): ${allFaqs.length} common questions with answers`,
    "",
    "## Optional",
    "",
    `- [Full content](${absoluteUrl("/llms-full.txt")}): all features, steps and FAQs in one plain-text file`,
    `- [Privacy policy](${absoluteUrl("/privacy")})`,
    `- [Terms of use](${absoluteUrl("/terms")})`,
  ];
  return lines.join("\n") + "\n";
}

export function llmsFullTxt() {
  const lines: string[] = [
    `# ${site.name} — ${site.tagline}`,
    "",
    `> ${site.longDescription}`,
    "",
    `Website: ${absoluteUrl("/")}`,
    ...(hasRealContact.email ? [`Contact: ${site.contact.email}`] : []),
    "",
    "## Key facts",
    "",
    ...keyFacts(),
    "",
  ];

  for (const f of features) {
    lines.push(`## ${f.name}`, "", `URL: ${absoluteUrl(`/features/${f.slug}`)}`, "", f.intro, "");
    for (const h of f.highlights) lines.push(`- **${h.title}:** ${h.text}`);
    lines.push("", "How it works:", "");
    f.steps.forEach((s, i) => lines.push(`${i + 1}. **${s.title}:** ${s.text}`));
    lines.push("");
    for (const q of f.faqs) lines.push(`**Q: ${q.q}**`, "", `A: ${q.a}`, "");
  }

  lines.push("## Also included", "");
  for (const e of extras) lines.push(`- **${e.title}:** ${e.text}`);
  lines.push("", `## Coming later: ${aiAssistant.title} (${aiAssistant.status})`, "", aiAssistant.text, "");

  lines.push("## Paper register vs TrueFit", "", "| Job | Paper register | TrueFit |", "| --- | --- | --- |");
  for (const c of comparison) lines.push(`| ${c.label} | ${c.paper} | ${c.truefit} |`);
  lines.push("");

  lines.push("## Pricing", "", `${pricing.price} — ${pricing.label}. ${pricing.note}`, "", "Included:", "");
  for (const item of pricing.included) lines.push(`- ${item}`);
  lines.push("");

  lines.push("## Frequently asked questions", "");
  for (const group of faqGroups) {
    lines.push(`### ${group.title}`, "");
    for (const q of group.items) lines.push(`**Q: ${q.q}**`, "", `A: ${q.a}`, "");
  }

  return lines.join("\n");
}
