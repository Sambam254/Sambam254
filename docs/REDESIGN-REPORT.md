# One Stop Therapy Shop: Website Redesign Report

Branch: `website-redesign` · Prepared 28 November 2026 · Base: `main` @ 2898165

This document is the handover for the redesign: what exists, what moved, what was tested, what is still needed from the owner, and what comes next.

---

## 1. Summary of what changed

* **New entrance page** at `/` with two doors: HR & Career Coaching and Wellness & Spa. Tagline: *Professional Growth. Personal Wellbeing.*
* **Career division** moved, intact, to `/career/`. All services, prices, PayPal order modal, intake forms, lead magnet, FAQs, testimonials and blog links are preserved. Old homepage anchors (for example `/#services`) automatically forward to `/career/#services`.
* **Wellness & Spa division** built at `/wellness/` with a full treatment menu, four treatment category pages, packages and gift cards, education catalogue with waitlist, shop, Self Care for Moms, and an about and contact page.
* **Holistic Kids** built inside Wellness at `/wellness/holistic-kids/` with its own playful identity, characters, books section, shop and partnerships inquiry form.
* **Etsy integration**: 29 live Etsy listings displayed in branded collections, each linking to its Etsy listing for checkout.
* **Fresha integration**: Book Now, packages and gift card buttons throughout, plus a sticky mobile booking bar.
* **Central content file** `assets/site/config.js` controls prices, treatments, products, courses, reviews, promotions and contact details.
* **"Existing clients only" language removed** sitewide. Wellness now welcomes new and returning clients.
* **SEO**: sitemap expanded from 53 to 68 URLs, unique titles and descriptions, structured data (Organization, DaySpa, Service, FAQPage, BreadcrumbList), `llms.txt` updated.
* **Privacy policy** updated for opt in mailing lists, Etsy, FormSubmit, children's privacy and health information.
* **Fixes to existing pages**: 9 broken internal links repaired, stale Fresha cart IDs removed from 8 pages, leftover "4 hr delivery" claim on `resume-services.html` aligned with the earlier homepage change, outdated MailerLite claim corrected.

No URLs were removed. No existing page was deleted. No new paid services were added.

---

## 2. Asset inventory (preserved, relocated, integrated)

| Asset | Source | Status | Location now |
|---|---|---|---|
| HR homepage content, PayPal order modal, intake forms | `index.html` | Relocated intact | `/career/` |
| Resume services, template shop, bundles, order flow | repo | Preserved, unchanged URLs | same |
| 32 blog articles | `/blog/` | Preserved, linked by topic | same |
| Wellness articles hub | `wellness-resources.html` | Preserved, 3 broken links fixed | same, linked from Wellness |
| Crown logos (hero, circle) | `/assets/` | Used across all new pages | header, landing |
| Samantha portrait | `/assets/samantha-russell.jpg` | Used | `/wellness/about/` |
| AI generated studio image | `/assets/wellness-holistic-image.png` | **Not used** (does not show the real studio) | n/a |
| Legal Document Support, Legal Resources, SafeGround | repo | Preserved, not in primary nav, linked from footer "Other Resources" | same |
| Fresha listing: 17 bookable services, VIP 60 package, gift cards | Fresha | Integrated | treatment menu, packages |
| Fresha rating 5.0, 176 reviews, 5 review quotes | Fresha | Integrated with "via Fresha" attribution | Wellness pages |
| Etsy: 18 Holistic Kids listings | Etsy | Integrated | Holistic Kids, Shop |
| Etsy: 11 of 14 Self Care for Moms listings | Etsy | Integrated (3 held back, see section 5) | Self Care for Moms, Shop |
| Pip & Friends characters (Pip, Moss, Lumi, Sunny) | Etsy listings | Text profiles only, no recreated artwork | Holistic Kids |
| Holistic Kids books | Brief | Shown as **Coming soon** until links are provided | Holistic Kids `#books` |
| Reiki training materials | Not found | Courses shown as **Waitlist / Coming soon** | `/wellness/education/` |

---

## 3. URL map

| URL | Purpose |
|---|---|
| `/` | Entrance page (new) |
| `/career/` | HR & Career homepage (former homepage) |
| `/resume-services.html`, `/shop.html`, `/bundles/*`, `/order-flow/*`, `/blog/*` | Unchanged |
| `/wellness/` | Wellness homepage |
| `/wellness/treatments/` | Full menu |
| `/wellness/massage/`, `/facials/`, `/reflexology/`, `/reiki/` | Category pages |
| `/wellness/packages/` | Packages and gift cards (`#gift-cards`) |
| `/wellness/education/` | Reiki and courses, waitlist |
| `/wellness/shop/`, `/wellness/self-care-for-moms/` | Etsy collections |
| `/wellness/about/` | Studio info and contact form |
| `/wellness/holistic-kids/` (+ `shop/`, `partnerships/`) | Holistic Kids |
| `/wellness/gift-cards/`, `/wellness/courses/`, `/wellness/contact/` | Redirect pages to the above |

The proposed career sub URLs (`/career/resume-writing/` and similar) were **not** created because the existing indexed pages already rank for that content. Creating duplicates would split search value. They can be added later as redirects if wanted.

Proposed Holistic Kids sub pages `books/`, `pip-and-friends/`, `activities/`, `printables/`, `parent-resources/` were combined into sections of the Holistic Kids homepage because there is not yet enough content to justify separate pages.

---

## 4. Testing report

Automated crawl of all 83 HTML pages at mobile width (390 px) using a headless browser.

| Check | Result |
|---|---|
| Internal links on new pages | **0 broken** |
| Internal links on existing pages | 9 broken found and fixed. 2 remaining placeholders (see section 5, item 14) |
| JavaScript errors on new pages | **0** |
| Horizontal overflow on mobile (all new pages and career) | **0 pages** |
| Forms on new pages (5) | All post to FormSubmit, all redirect to `/thank-you.html`, required fields and consent boxes present |
| Etsy product photos (29) | **29 of 29 load** (checked in a live browser) |
| Etsy listing links (29) | Taken directly from the live shop on 28 Nov 2026 |
| Fresha booking, packages and gifts links | Verified live on 28 Nov 2026 |
| `sitemap.xml` | Valid XML, 68 URLs |
| Desktop and mobile layout | Screenshots reviewed for entrance, wellness, Holistic Kids and career pages |

Not tested, by design: real PayPal payments, Fresha checkout and Etsy checkout (no purchases were made). FormSubmit submissions were not sent to avoid filling your inbox. Please submit each form once after the preview is live (section 7).

Note: the order flow pages report `tailwind is not defined` only in the offline test because the Tailwind CDN was blocked. They work normally online.

---

## 5. Outstanding owner items (one consolidated list)

### Must confirm before merging to production
1. **Career testimonials** (J.M., T.K., A.L. on `/career/` and `resume-services.html`). Confirm these are real clients who agreed to be quoted. If not, they must be removed.
2. **Professional claims**: "hired hundreds of people", "5★ client rating" on career pages, and "Commissioner for Taking Affidavits" on `shop.html`. Confirm each is current and accurate, especially the commissioner credential.
3. **Vampire Facial (PLLA Infusion)**. Confirm this treatment is within your scope of practice and permitted in your setting. The website uses a minimal, claim free description.
4. **Public address**. Your Fresha profile and Fresha link show *102 Ritson Road South*. The website does not display it, but Fresha does. Decide whether to change what Fresha shows.

### Information needed to complete pages
5. **Children's books**: publication status and buy links for *When My Feelings Go RED*, *Calm Colouring Book* and *When Goodbyes Feel Hard*. They show as "Coming soon" until updated in `config.js`.
6. **Holistic Kids artwork**: original character illustrations (PNG) for Pip, Moss, Lumi and Sunny. Google Drive needs to be reconnected for me to search it.
7. **Studio photographs**: real photos of the treatment room, entrance and products. No authentic studio photos exist in the repository.
8. **Dermaplaning**: listed in the brief but not on Fresha. Add it to Fresha if offered, then to `config.js`.
9. **Fresha service count**: Fresha says 28 services, 17 are publicly bookable. Check for hidden or archived services.
10. **Fresha hours** show Mon to Fri 1:45 to 3:15 PM and Sat 10:00 to 11:45 AM. Confirm these are right. The website says "by appointment" and does not list hours.
11. **Reiki course details**: curriculum, pricing, platform choice, and exact certificate wording.
12. **Social media links** (Instagram, TikTok, Facebook) for `config.js`.
13. **Email address**: the old README listed samantha.r.russell@outlook.com. The site uses onestoptherapyshop@gmail.com everywhere. Confirm that is correct.
14. **Affiliate placeholders**: `blog/building-your-village.html` and `blog/her-power-pack.html` contain `YOUR_AFFILIATE_LINK`, which is a broken button. Provide links or approve removal.
15. **Legal and SafeGround pages**: preserved and still indexed. Decide whether to keep them indexed, move them, or noindex them.
16. **Analytics**: no Google Analytics or Search Console tag was found in the repository. Share the verification code or access if you use them.

### Etsy shop housekeeping (no changes were made on Etsy)
17. Two candles titled "Merry Christmas Ya Filthy Animal" reference a film. That is a trademark and copyright risk on Etsy. They are **not** shown on the website. Consider removing or renaming them.
18. The engraved chopping board does not fit either collection and is not shown.
19. The Etsy shop location says **Toronto, Ontario** and the shop announcement (March 2022) mentions lingerie and crystals. Update both to match the current brand.
20. Etsy shop rating is 3.7 from older items, so it is not displayed on the website. Fresha's 5.0 is used instead.

### Access
21. **GitHub**: Claude could read the repository but was not permitted to push. Connect GitHub in claude.ai Settings → Connectors (with the Claude GitHub App given access to `Sambam254/Sambam254`), then the branch and pull request can be pushed.

---

## 6. Paid tools and subscriptions

**Required: none.** The site runs on GitHub Pages, Fresha, Etsy, PayPal and FormSubmit, all already in use.

Optional, for later:

| Tool | Purpose | Cost (as of Nov 2026) | Recommendation |
|---|---|---|---|
| Payhip | Reiki courses: lessons, downloads, payments, automatic access, certificates | Free plan with a 5% fee per sale. Plus $29 USD a month at 2%. Pro $99 USD a month at 0% | Best fit when the first course is ready. No monthly cost until you sell. |
| MailerLite | Newsletter sending | Free plan was cut to 250 subscribers and 2,500 emails a month in June 2026. Paid from $12 USD a month | With about 1,200 past clients, the free plan will be too small for a full list. Compare free plans before choosing. |
| Sender | Newsletter sending | Free plan advertised at 2,500 subscribers | Worth comparing with MailerLite |

Until an email tool is chosen, every signup arrives in your inbox with the interests and consent choices included, so nothing is lost.

---

## 7. Deployment instructions

1. Connect GitHub (section 5, item 21) so the `website-redesign` branch can be pushed and a pull request opened.
2. **Preview**: GitHub Pages serves only one branch. To preview before going live, either (a) review the pull request's changed files and screenshots, or (b) in a fork or a temporary repository, enable Pages on `website-redesign`. Do not change the Pages source of the live repository, since that would publish the branch.
3. Work through section 5 items 1 to 4.
4. Merge the pull request into `main`. GitHub Pages republishes in about a minute. Domain, HTTPS and `CNAME` are unchanged.
5. After launch:
   * Submit each new form once and confirm the emails arrive.
   * Click Book Now, Gift Cards and one Etsy product on a phone.
   * In Google Search Console, resubmit `https://onestoptherapyshop.com/sitemap.xml`.
6. **Rollback**: revert the merge commit on GitHub. The previous homepage returns immediately.

---

## 8. Roadmap: automated and digital revenue

| Priority | Opportunity | Effort | Why |
|---|---|---|---|
| 1 | Holiday gift card push: turn on the `promo` banner and feature gift cards | 5 minutes | Highest margin, seasonal, already set up on Fresha |
| 2 | Publish *When My Feelings Go RED* and add the buy link | Owner | Anchors the whole Pip & Friends product line |
| 3 | Printable Pip & Friends affirmation cards and activity pack on Etsy (digital) | Low | Zero fulfilment, reuses existing characters |
| 4 | Reiki Level I online course on Payhip, then open enrolment in `config.js` | Medium | Waitlist captures demand now |
| 5 | Choose an email tool and import signups. Set up a welcome email per interest | Low | Turns forms into automated follow up |
| 6 | Classroom and school bundles for Holistic Kids | Medium | Partnership form is already live |
| 7 | Guided meditation audio library (digital) | Medium | Recurring passive product, cross sells Reiki |
| 8 | Add real studio photos and a short studio video | Low | Biggest remaining conversion lift for the spa |
| 9 | Self Care for Moms printable bundle | Low | Extends Moon Mama with zero shipping |
| 10 | Career division: move intake to automatic email delivery for templates | Medium | Reduces manual work on low priced items |
