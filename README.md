# One Stop Therapy Shop

**Professional Growth. Personal Wellbeing.**
Live site: https://onestoptherapyshop.com

One Stop Therapy Shop has two divisions:

| Division | Homepage | What it sells | Where checkout happens |
|---|---|---|---|
| HR & Career Coaching | `/career/` | Resumes, LinkedIn, interview and career coaching, HR templates | PayPal (existing order modal and order forms) |
| Wellness & Spa | `/wellness/` | Spa treatments, packages, gift cards | Fresha |
| Holistic Kids (inside Wellness) | `/wellness/holistic-kids/` | Pip & Friends products | Etsy |
| Self Care for Moms (inside Wellness) | `/wellness/self-care-for-moms/` | Moon Mama products | Etsy |
| Reiki & Education (inside Wellness) | `/wellness/education/` | Course waitlists (courses not yet open) | Waitlist form |

The homepage `/` is the entrance page with two doors: HR & Career Coaching and Wellness & Spa.

---

## Updating the website (no coding needed)

Almost everything on the Wellness, Holistic Kids, Shop and Education pages comes from **one file**:

```
assets/site/config.js
```

### How to edit it on GitHub
1. Go to the repository on github.com and open `assets/site/config.js`.
2. Click the pencil icon (Edit this file).
3. Make your change. Keep the quotes `" "` and commas `,` exactly as they are.
4. Click **Commit changes**. The live site updates in about one minute.

If a page ever looks empty after an edit, a quote or comma is probably missing. Open the file's **History**, compare with the last version, and fix or revert.

### What to change, and where in `config.js`

| I want to… | Section | Example |
|---|---|---|
| Change a spa price or description | `treatments` | `price: "from $60"` |
| Hide a treatment | `treatments` | add `show: false,` to that item |
| Update the Fresha rating or review count | `fresha` | `reviewCount: 190` |
| Add or change a client review | `reviews` | copy a line, change the text |
| Add a prepaid package | `packages` | copy the VIP 60 block |
| Add an Etsy product | `products` | copy a product block, change name, price, url, image |
| Feature a product on a homepage | `products` | add `featured: true,` |
| Hide a product | `products` | add `show: false,` |
| Open a course for enrolment | `courses` | `status: "available", price: "$222", enrollUrl: "https://…"` |
| Mark a children's book as for sale | `kids.books` | `status: "available", buyUrl: "https://…"` |
| Turn on a promotion banner | `promo` | `show: true, text: "…"` |
| Change email, phone, social links | `business` | `instagram: "https://instagram.com/…"` |

**Adding an Etsy product photo:** open the listing on Etsy, right click the main photo, choose *Copy image address*, and paste it as the `image`. The listing `url` can be shortened to `https://www.etsy.com/ca/listing/` followed by the listing number.

### Career division content
The career homepage (`/career/index.html`) and the existing career pages (`resume-services.html`, `shop.html`, bundle and order pages) keep their original structure and PayPal checkout. Career prices are set in two places on `/career/index.html`:
* the visible price on each service card, and
* the `__ppLinks` list near the bottom of the file, which sets the PayPal amount.
Change both when a career price changes.

### Forms
All forms send to `onestoptherapyshop@gmail.com` through FormSubmit (free). After sending, visitors land on `/thank-you.html`. Forms on the site:
* Newsletter with interest choices (homepage)
* Course waitlist (`/wellness/education/`)
* Wellness contact (`/wellness/about/#contact`)
* Holistic Kids notify list (`/wellness/holistic-kids/#notify`)
* Partnership inquiry (`/wellness/holistic-kids/partnerships/`)
* Existing career contact, lead magnet and order forms (unchanged)

Each submission email includes a `form` field so you can tell which form it came from, and a `marketing_consent` field showing whether the person opted in to emails.

---

## File structure

```
index.html                    Entrance page (two divisions)
career/index.html             HR & Career Coaching homepage (the former homepage)
wellness/                     Wellness & Spa division
  index.html                  Wellness homepage
  treatments/ massage/ facials/ reflexology/ reiki/
  packages/                   Packages & gift cards (Fresha)
  education/                  Reiki & courses catalogue, waitlist
  shop/  self-care-for-moms/  Etsy collections
  about/                      Studio info and contact form
  holistic-kids/              Holistic Kids sub brand (+ shop/, partnerships/)
  gift-cards/ courses/ contact/   Short redirects to the pages above
assets/site/config.js         ← Edit this for business content
assets/site/site.css          Shared design system (colours, fonts, layout)
assets/site/layout.js         Builds header, footer, menus and product grids from config.js
thank-you.html                Form confirmation page
blog/, bundles/, order-flow/, shop.html, resume-services.html, …   Existing pages, unchanged URLs
legal-*.html, safeground*     Removed 29 Nov 2026 (redirect stubs to homepage, noindex)
docs/REDESIGN-REPORT.md       Audit, test results, open items and roadmap
```

## Tech stack
* Static HTML, CSS and JavaScript. No build step.
* Hosting: GitHub Pages from the `main` branch, custom domain `onestoptherapyshop.com` (see `CNAME`).
* Bookings: Fresha. Shop: Etsy (with Printify fulfilment). Career payments: PayPal. Forms: FormSubmit.
* No paid subscriptions are required by the website.

## Deploying changes
* `main` is production. Anything committed to `main` goes live in about a minute.
* Larger changes are made on a separate branch (for example `website-redesign`), reviewed through a pull request, then merged into `main`.
* To roll back, open the commit history on GitHub and revert the commit.

## Contact
* Email: onestoptherapyshop@gmail.com
* Phone: 905-244-5513
