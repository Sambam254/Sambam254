# PROJECT_STATUS

Updated: 29 Nov 2026
Branch: `website-redesign` · PR #1 merged to `main` on 29 Nov 2026 (owner approved). **Live at onestoptherapyshop.com.** Continue new work on `website-redesign` and open a new PR for each release.

## Stage
Phases 0, 1 and 2 complete. Next: **Phase 3, Existing Asset Commercialization.**

## Completed
* **Original redesign (28 Nov):** entrance page, career homepage moved to `/career/`, Wellness & Spa division, Holistic Kids, Etsy collections (29 listings), Fresha pathways, central `config.js`, sitemap, privacy policy, README, `docs/REDESIGN-REPORT.md`.
* **Phase 0:** GitHub connected, branch pushed, draft PR #1 opened, PROJECT_CONTEXT, PROJECT_STATUS and ASSET_INVENTORY created.
* **Phase 1:** new homepage (headline, tagline "Nurturing every stage of growth.", six pillar hierarchy, founder section), sitewide navigation, parent bar, footer, disclaimers and newsletter interests updated to the holistic brand. Education relabelled "Reiki Academy".
* **Phase 2:** `/holistic-coaching/` flagship page ($150 CAD plus tax, 90 min) with session request form, FAQ and Service schema. Printable intake and consent form at `/holistic-coaching/intake-form/` and wellness action plan at `/holistic-coaching/wellness-plan/` (both noindex). Flagship banner on the wellness homepage. Spa (Fresha) and career (PayPal) pathways unchanged.

* **29 Nov update (PR #2, live):** flagship booking switched from request form to direct Fresha link; owner bio on homepage; Holistic Kids books live with Amazon links (paperback, Kindle, sample); YouTube Episode 1 embedded; YouTube in footer.

* **29 Nov SEO batch (PR #3, awaiting approval):** Reiki Academy with bookable Fresha training (Level 1 $220, Level 2 $250, Level 1 & 2 $440); `/mindful-living/` hub; discovery call note; legal page dedupe; canonical, Open Graph, meta and image fixes; noindex on order and confirmation pages; optional GA4 (`config.js` → `analytics.ga4Id`); Search Console verification file `googlec3f26d29fd9a18c3.html`. Backup of prior production: branch `backup/pre-seo-2026-11-29`.
* **Google Business Profile (29 Nov, submitted, pending Google review):** primary category Reiki therapist; additional Career guidance service, Life coach, Spa, Reflexologist, Facial spa (Human resource consulting removed); new description; YouTube added; 9 services with prices; Fresha booking link; 2 posts (New Chapter, Reiki training).
* **Search Console:** URL prefix property created for https://onestoptherapyshop.com/, verification pending until PR #3 is live.

## Pending
* Phase 3: Holistic Kids books and links, Mindful Living use of existing digital products, Etsy review.
* Phase 4: Reiki Academy course architecture from Drive materials (Level 1 manual, Level 2 course, kids guides).
* Phase 5: dedicated Mindful Living hub.
* Phase 6: email tool, digital delivery, course platform (Payhip recommended, needs approval).
* Phase 7: full testing, accessibility review, production approval.

## Blockers and owner actions
* Approve PR #3, then: verify Search Console (HTML file method), submit `sitemap.xml`, request indexing for priority pages.
* Fresha: archive or close old venues (Bowmanville 380 Baseline Road West; second Oshawa venue `w9sav6tk`); fix category (shows as nail salon); fix "Holisitic" typo; Reiki training durations show 1 hour.
* Google hours (Mon to Fri 9 to 6, Sat 10 to 3) do not match Fresha hours. Owner to confirm.
* Pre merge checks in `docs/REDESIGN-REPORT.md` section 5 (career testimonials, Fresha address). Commissioner claims removed 29 Nov; Vampire Facial confirmed non invasive by owner.

## Testing (last batch, 29 Nov)
86 pages crawled: 0 broken internal links on new pages, 0 JS errors, 0 mobile overflow. Known: 2 `YOUR_AFFILIATE_LINK` placeholders in older blog posts.
