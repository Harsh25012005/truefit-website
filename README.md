# TrueFit website

Marketing website for the TrueFit tailor shop app — Next.js 16 (App Router) + Tailwind CSS 4,
light theme, every page static.

This folder is a self-contained project: it has its own `package.json`, lockfile and config, so
you can move it out of the app repository at any time and it keeps working.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

```bash
npm run build && npm start   # production build
npm run lint
```

## Where things are

| What | Where |
| --- | --- |
| All page copy, features, FAQs, pricing | `lib/content.ts` |
| Site name, URL, contact details, social links | `lib/site.ts` |
| Pages | `app/` (`page.tsx` = home, `features/`, `pricing/`, `faq/`, `privacy/`, `terms/`) |
| Phone mockups of the app | `components/phone.tsx` |
| Waitlist form | `components/waitlist-form.tsx` |
| Structured data (JSON-LD) | `lib/schema.ts` |
| `llms.txt` / `llms-full.txt` for AI assistants | `lib/llms.ts` |
| Social share images | `lib/og.tsx`, `app/opengraph-image.tsx` |
| Colours, fonts, shared styles | `app/globals.css` |
| Icons (favicon, app icons) | `scripts/generate-icons.mjs` — run `node scripts/generate-icons.mjs` after changing the logo |

Change a fact once in `lib/content.ts` and it updates the pages, the FAQ structured data, the
sitemap and `llms.txt` together.

## Waitlist

The form saves an email address or WhatsApp number to the `website_waitlist` table in the
TrueFit Supabase project. Visitors can only add rows — they can't read, change or delete them.
See the entries in the Supabase dashboard → Table Editor → `website_waitlist`, or with SQL:

```sql
select contact, contact_type, created_at from public.website_waitlist order by created_at desc;
```

Indian mobile numbers typed without `+91` are saved with it, and the same contact can't be added
twice.

## Before you launch

1. **Domain** — set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.truefit.in`, no trailing slash) in
   your hosting settings. Until it is set the site tells search engines **not** to index it, so
   a preview copy never shows up in Google.
2. **Contact details** — replace the placeholders in `lib/site.ts`: email, WhatsApp number,
   city/state and `legalName`. Placeholder values are kept out of the structured data
   automatically.
3. **Play Store** — when the app is live, paste the link into `site.app.playStoreUrl`.
4. **Social profiles** — add any you have to `site.social` (used for Google's `sameAs`).
5. **Legal pages** — `app/privacy/page.tsx` and `app/terms/page.tsx` are written to match how the
   app works today, but they are a starting point, not legal advice. Have them reviewed, and
   make sure you can keep the promises in them (for example, replying to deletion requests
   within 30 days).
6. **Search Console** — after launch, add the site to Google Search Console and Bing Webmaster
   Tools and submit `https://your-domain/sitemap.xml`.

## Deploying

Any host that runs Next.js works. On Vercel: import the repository, set the **Root Directory**
to this folder (or to the repository root once the folder is moved), and add the environment
variables from `.env.example`.

## SEO and AI search

- Every page has its own title, description, canonical URL, Open Graph and Twitter card.
- Structured data: Organization, WebSite, MobileApplication (free offer), FAQPage,
  BreadcrumbList and ItemList.
- `robots.txt` welcomes search engines and AI crawlers (GPTBot, ClaudeBot, PerplexityBot,
  Google-Extended and others); `sitemap.xml` lists every page.
- `/llms.txt` and `/llms-full.txt` give AI assistants a plain-text summary of TrueFit.
- Pages are static, CSS is inlined, fonts are self-hosted and there are no images to download
  above the fold — the phone mockups are HTML.
- No made-up ratings, reviews or user counts. Keep it that way: search engines penalise them
  and AI assistants repeat them.
