# ASSET_INVENTORY

## Purchasing pathways
| Offer | Checkout | Link / location |
|---|---|---|
| Holistic Coaching & Energy Healing | Fresha once the service is added (owner action). Until then: request form on `/holistic-coaching/` | `config.js` → `flagship.bookingUrl` |
| Spa treatments | Fresha | https://www.fresha.com/a/one-stop-therapy-shop-oshawa-102-ritson-road-south-0re1cnhn/booking?allOffer=true |
| Packages (VIP 60: 5 × 60 min massage, $300) | Fresha | `/packages` on the Fresha venue URL |
| Gift cards | Fresha | `/gifts` on the Fresha venue URL |
| Career services ($49 to $349) | PayPal | `/career/index.html` (`__ppLinks`), `resume-services.html` |
| Career and HR templates | PayPal / order flow | `shop.html`, `bundles/`, `order-flow/` |
| Holistic Kids and Self Care for Moms products | Etsy | https://www.etsy.com/ca/shop/onestoptherapyshop |
| Reiki courses | Not yet open (waitlist form) | `/wellness/education/` |

## Etsy (verified 28 Nov 2026, 32 listings)
* Holistic Kids (18, all shown): Pip & Friends blanket, I Am Loved bunny plush, I Am Loved mug, affirmation sticker sheet, 10 single affirmation stickers, 4 kids tees.
* Self Care for Moms (14, 11 shown): Moon Mama journal, hooded blanket, hoodie, soy candle, mug; 7 Day Gratitude Workbook, 30 Day Glow Up Workbook, mindful colouring pages (digital); Full Moon and New Moon ritual candles; 13.75 oz scented candle.
* Not shown: two "Ya Filthy Animal" candles (film reference, trademark risk), engraved chopping board.
* Fulfilment partners on Etsy: Printify, Drop.

## Fresha (verified 28 Nov 2026)
5.0 rating, 176 reviews. 17 publicly bookable services (listing says 28). Full list with prices in `config.js` → `treatments`.

## Intellectual property
* Crown logo files: `assets/osts-hero-logo.png`, `assets/osts-circle-logo.png`.
* Founder photo: `assets/samantha-russell.jpg`.
* Holistic Kids characters: Pip the Bunny, Moss the Turtle, Lumi the Bee, Sunny the Bird (artwork files not yet in repo).
* Books (status unconfirmed): When My Feelings Go RED, Calm Colouring Book, When Goodbyes Feel Hard.
* `assets/wellness-holistic-image.png` is AI generated. Not used as a studio photo.

## Source files in owner's Google Drive (not in repo)
* Reiki: Level 1 Reiki manual (docx), Level 1 outline folder, Reiki Level 2 course (docx and PDF), Reiki booklet draft, Reiki worksheets, Reiki workshops notes, Reiki_Website_Content_2025.
* Kids: Kids Reiki Guide (several versions), Kids Reiki Workshop Guide, "My Awesome Reiki Adventure" workshop booklet, Reiki for Moms and Kids Workshop notes.

## Content in repo
* 32 blog articles in `/blog/` (career, wellness, parenting, legal).
* `wellness-resources.html` wellness article hub.
* Legal and SafeGround pages preserved, not in primary navigation.
