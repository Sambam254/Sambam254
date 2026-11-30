# PROJECT_STATUS

Updated: 29 Nov 2026
Branch: `website-redesign` · PR #1 merged to `main` on 29 Nov 2026 (owner approved). **Live at onestoptherapyshop.com.** Continue new work on `website-redesign` and open a new PR for each release.

## Stage
Phases 0, 1 and 2 complete, plus SEO, Google Business Profile and Search Console work (live 29 Nov). Next: **Phase 3, Existing Asset Commercialization.**

## Completed
* **Original redesign (28 Nov):** entrance page, career homepage moved to `/career/`, Wellness & Spa division, Holistic Kids, Etsy collections (29 listings), Fresha pathways, central `config.js`, sitemap, privacy policy, README, `docs/REDESIGN-REPORT.md`.
* **Phase 0:** GitHub connected, branch pushed, draft PR #1 opened, PROJECT_CONTEXT, PROJECT_STATUS and ASSET_INVENTORY created.
* **Phase 1:** new homepage (headline, tagline "Nurturing every stage of growth.", six pillar hierarchy, founder section), sitewide navigation, parent bar, footer, disclaimers and newsletter interests updated to the holistic brand. Education relabelled "Reiki Academy".
* **Phase 2:** `/holistic-coaching/` flagship page ($150 CAD plus tax, 90 min) with session request form, FAQ and Service schema. Printable intake and consent form at `/holistic-coaching/intake-form/` and wellness action plan at `/holistic-coaching/wellness-plan/` (both noindex). Flagship banner on the wellness homepage. Spa (Fresha) and career (PayPal) pathways unchanged.

* **29 Nov update (PR #2, live):** flagship booking switched from request form to direct Fresha link; owner bio on homepage; Holistic Kids books live with Amazon links (paperback, Kindle, sample); YouTube Episode 1 embedded; YouTube in footer.

* **29 Nov SEO batch (PR #3, LIVE 29 Nov):** Reiki Academy with bookable Fresha training (Level 1 $220, Level 2 $250, Level 1 & 2 $440); `/mindful-living/` hub; discovery call note; legal page dedupe; canonical, Open Graph, meta and image fixes; noindex on order and confirmation pages; optional GA4 (`config.js` → `analytics.ga4Id`); Search Console verification file `googlec3f26d29fd9a18c3.html`. Backup of prior production: branch `backup/pre-seo-2026-11-29`.
* **Google Business Profile (29 Nov, submitted, pending Google review):** primary category Reiki therapist; additional Career guidance service, Life coach, Spa, Reflexologist, Facial spa (Human resource consulting removed); new description; YouTube added; 9 services with prices; Fresha booking link; 2 posts (New Chapter, Reiki training).
* **Search Console (29 Nov):** verified (HTML file, keep `googlec3f26d29fd9a18c3.html`). sitemap.xml resubmitted, read 70 pages. Indexing requested: /, /holistic-coaching/, /wellness/education/, /wellness/holistic-kids/, /mindful-living/, /wellness/. Existing history kept (193 clicks in last 3 months; 38 indexed, 48 not indexed before this update).
* **Fresha (29 Nov):** coaching service renamed "Holistic Coaching & Energy Healing 90 min"; business types now Massage (main), Spa & sauna, Beauty Salon (Nails removed). Owner set VIP 60 to $320 and corrected hours. Old Bowmanville Fresha URL now redirects to the Oshawa listing.
* **Google hours (29 Nov, pending review):** matched to Fresha: Mon, Wed, Fri 10:30 to 8; Tue, Thu, Sat 10:30 to 4; Sun 11 to 4.

## Pending
* Phase 3: Holistic Kids books and links, Mindful Living use of existing digital products, Etsy review.
* Phase 4: Reiki Academy course architecture from Drive materials (Level 1 manual, Level 2 course, kids guides).
* Phase 5: dedicated Mindful Living hub.
* Phase 6: email tool, digital delivery, course platform (Payhip recommended, needs approval).
* Phase 7: full testing, accessibility review, production approval.

## Blockers and owner actions
* Resolved 29 Nov: Fresha is used only for payment for Reiki training (course runs two days; Fresha 1 hour duration is intentional). Fresha keeps the outlook email; website and Google keep gmail.
* Pre merge checks in `docs/REDESIGN-REPORT.md` section 5 (career testimonials, Fresha address). Commissioner claims removed 29 Nov; Vampire Facial confirmed non invasive by owner.

## Testing (last batch, 29 Nov)
86 pages crawled: 0 broken internal links on new pages, 0 JS errors, 0 mobile overflow. Known: 2 `YOUR_AFFILIATE_LINK` placeholders in older blog posts.

* **29 Nov (PR #5):** Owner decision: removed SafeGround, Legal Document Support, Legal Resources Hub, Ontario Legal Kit bundle and its order page. Each URL is now a noindex redirect stub to the homepage; all links removed site wide; sitemap now 66 URLs. Family court blog posts kept but unlinked from menus. Still live and awaiting owner decision: 6 legal templates in `shop.html` and the Life Admin Bundle (includes the Legal Kit templates).
* **29 Nov (PR #6):** Removed the 6 legal templates, Legal Starter Pack and Life Admin Bundle from the shop and order form; Life Admin bundle and order pages are noindex redirects to /shop.html; shop copy reworded to career and HR. Sitemap 65 URLs.
* **29 Nov (PR #7):** Personal outlook address removed from 3 blog posts, success.html and docs; replaced with "get in touch" links to onestoptherapyshop@gmail.com. Blog privacy scan: no other personal emails, phones or addresses.
