# PROJECT_CONTEXT

Read this first when resuming. Do not re-audit the repository. See PROJECT_STATUS.md for where work stands and ASSET_INVENTORY.md for assets and links.

## Business
One Stop Therapy Shop (OSTS), founded 2017 by Samantha Russell, Oshawa, Ontario.
Direction (Nov 2026): an authentic holistic wellness, spiritual education, coaching and personal development brand.

**Tagline:** Nurturing every stage of growth.
**Homepage headline:** Reconnect with yourself. Reclaim your energy. Grow with intention.
**Primary call to action:** Book Your Holistic Coaching Session.

### Business hierarchy (priority order)
1. **Holistic Coaching & Energy Healing**: flagship. 90 min, $150 CAD plus applicable taxes. `/holistic-coaching/`. Booked directly on Fresha.
2. **Reiki Academy**: courses and training. `/wellness/education/`. Level 1 $220, Level 2 $250, Level 1 & 2 $440, booked on Fresha (https://l.fresha.com/0c4rtb9q6).
3. **Holistic Kids**: books, Pip & Friends characters, resources. `/wellness/holistic-kids/`
4. **Mindful Living**: spiritual development, manifestation, mindfulness, gratitude, self compassion. `/mindful-living/`, with Self Care for Moms at `/wellness/self-care-for-moms/`
5. **Wellness & Spa**: massage, facials, reflexology, Reiki sessions. `/wellness/`
6. **Career Coaching**: individual career services and digital products. `/career/`

Corporate HR consulting is not part of the growth strategy. Existing HR pages and resources stay online.

### Brand rules
* Keep the crown logo and existing visual identity. Warm, sophisticated, luxurious, with meaningful spiritual elements. Not generic spa or corporate.
* Preserve Holistic Kids branding and original characters (Pip the Bunny, Moss the Turtle, Lumi the Bee, Sunny the Bird). Never recreate or AI generate them.
* Never present AI images as the real studio. Never invent testimonials, credentials, awards or partnerships.
* Position spiritual and energy services as wellness education and personal development, not psychotherapy, medical or psychological treatment.
* Relaxation massage is non RMT. Say so where massage is sold.
* Public location: Oshawa, Ontario only. No street address on the website.
* Owner style: no hyphens in body copy.
* Founder credentials confirmed by owner: Reiki Master (2017), Reiki Level 1 & 2, Life Coach, educator. Awards (owner stated, on Instagram): Fresha top spa in North America 2023, 2025, 2026; Canadian Choice Award 2026 finalist (Beauty Spas). Community giving: IPV fundraisers; donations to Luke's Place, Bethesda House, Pregnancy Help Centre. Founder story lives on `about/samantha-russell.html`. Not a Commissioner for Taking Affidavits (do not claim).
* Homepage bio text is owner supplied (29 Nov 2026). Do not rewrite without approval.

## Technical architecture
* Static HTML, CSS, JS. GitHub Pages from `main`, custom domain via `CNAME`. No build step.
* `assets/site/config.js`: single source for business details, prices, treatments, flagship service, products, courses, reviews, promo banner.
* `assets/site/layout.js`: renders header, footer, nav and data driven blocks (`data-render="menu|reviews|packages|products|courses|books|characters|upcoming"`, `data-fresha`, `data-bind`).
* `assets/site/site.css`: design system. Body classes: `parent`, `wellness`, `kids` (`career` reserved).
* Career pages (`/career/`, `resume-services.html`, `shop.html`, bundles, order flow) keep their original inline styles and PayPal flow.
* Forms: FormSubmit to onestoptherapyshop@gmail.com, redirect `/thank-you.html`, consent checkboxes for marketing.

## Integrations (keep)
Fresha (spa booking, packages, gift cards) · Etsy (products, Printify fulfilment) · PayPal (career services) · FormSubmit (forms).

## Constraints
* No paid tools or subscriptions without owner approval.
* Never merge to `main` (production) without owner approval.
* No changes on Fresha, Etsy or PayPal accounts without approval.
* No credentials, client information or sensitive owner information in the repository.
* Credit efficient: targeted edits, test once per batch, consolidate owner questions.
