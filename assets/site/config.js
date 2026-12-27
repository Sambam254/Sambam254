/* ==========================================================================
   ONE STOP THERAPY SHOP: CENTRAL SITE CONFIGURATION
   --------------------------------------------------------------------------
   This is the ONE file to edit when business details change.
   Prices, Fresha links, Etsy products, courses, promotions and contact
   details used across the Wellness & Spa and Holistic Kids pages all
   come from here. See README.md ("Updating the website") for help.

   Rules for editing:
   • Keep the quotes and commas exactly as they are.
   • Text goes between the quotes: "like this".
   • To hide an item without deleting it, set  show: false
   • After saving, commit to GitHub. The site updates in about 1 minute.
   ========================================================================== */

window.OSTS = {

  /* ---------- BUSINESS DETAILS ---------- */
  business: {
    name: "One Stop Therapy Shop",
    shortName: "OSTS",
    tagline: "Nurturing every stage of growth.",
    founded: 2017,
    owner: "Samantha Russell",
    city: "Oshawa, Ontario",            // Public location. No street address by design.
    region: "Durham Region",
    email: "onestoptherapyshop@gmail.com",
    phone: "905-244-5513",
    phoneLink: "tel:9052445513",
    formEndpoint: "https://formsubmit.co/onestoptherapyshop@gmail.com",
    spaHoursNote: "Private, appointment only studio. See live availability on Fresha.",
    social: {
      instagram: "",   // Add full URL, for example "https://www.instagram.com/yourhandle"
      tiktok: "",
      youtube: "https://www.youtube.com/@onestoptherapyshop9852",
      facebook: "",
      linkedin: "https://www.linkedin.com/in/samanthar-russell",
      etsy: "https://www.etsy.com/ca/shop/onestoptherapyshop"
    }
  },

  /* ---------- FLAGSHIP SERVICE ----------
     bookingUrl: paste the Fresha link for this service once it is added on Fresha.
     While it is empty, "Book" buttons go to the request form on /holistic-coaching/. */
  flagship: {
    name: "Holistic Coaching & Energy Healing",
    duration: "90 minutes",
    price: "$150",
    priceNote: "CAD plus applicable taxes",
    bookingUrl: "https://www.fresha.com/a/one-stop-therapy-shop-oshawa-home-service-provider-mg4nfebg/booking?offerItems=sv%3A30561971&pId=129876",   // opens Fresha on the $150, 90 minute session
    callUrl: "https://www.fresha.com/a/one-stop-therapy-shop-oshawa-home-service-provider-mg4nfebg/booking?offerItems=sv%3A30561892&pId=129876",      // opens Fresha on the free 15 minute call
    page: "/holistic-coaching/",
    discoveryNote: "Free 15 minute discovery calls are available on Fresha."
  },

  /* ---------- ANALYTICS (optional, free) ----------
     Paste a Google Analytics 4 Measurement ID (looks like G-XXXXXXX) to start
     tracking visits and clicks on Book, Buy and Etsy/Amazon buttons. Leave empty to disable. */
  analytics: { ga4Id: "" },

  /* ---------- SITEWIDE PROMOTION BANNER ----------
     Set show: true to display a slim banner on wellness pages. */
  promo: {
    show: true,
    text: "Holiday gift cards are here. Delivered by email through Fresha, perfect for last minute gifts.",
    linkText: "Shop gift cards",
    link: "/wellness/packages/#gift-cards"
  },

  /* ---------- FRESHA (spa booking, packages, gift cards) ---------- */
  fresha: {
    booking: "https://l.fresha.com/0j40t7916",
    venue: "https://l.fresha.com/0j40t7916",
    packages: "https://l.fresha.com/084stc9t6",
    gifts: "https://l.fresha.com/054zt09z6",
    reviews: "https://l.fresha.com/0j40t7916",
    // Verified on Fresha 27 Dec 2026. Update when the numbers change.
    rating: "5.0",
    reviewCount: 182,
    verifiedOn: "December 2026"
  },

  /* ---------- CLIENT REVIEWS (verbatim from Fresha, first names and initial only) ---------- */
  reviews: [
    { text: "Samantha is the absolute professional and provides the utmost care and trust!", name: "Todd M.", service: "Relaxation massage" },
    { text: "Very professional, kind and helpful lady.", name: "Gail R.", service: "Seniors & Students massage" },
    { text: "Amazing experience. Felt relaxed and comfortable.", name: "Brenda R.", service: "Reflexology" },
    { text: "Amazing experience every visit!", name: "Todd M.", service: "Relaxation massage" },
    { text: "The best!", name: "Amierthan N.", service: "Relaxation massage" }
  ],

  /* ---------- SPA TREATMENT MENU ----------
     Prices and durations verified against Fresha on 28 Nov 2026.
     category: massage | facials | reflexology | reiki | combos | addons     */
  treatments: [
    { category: "massage", name: "Relaxation Massage", duration: "30 to 90 min", price: "from $55",
      desc: "Gentle, light pressure relaxation massage in a calm private setting. Designed to help you unwind and leave feeling refreshed." },
    { category: "massage", name: "Indian Head Massage", duration: "30 min", price: "$55",
      desc: "Traditional techniques for the scalp, neck and shoulders to ease everyday tension and promote a sense of calm." },
    { category: "massage", name: "Seniors & Students Massage", duration: "60 min", price: "$75",
      desc: "A 60 minute relaxation massage at a reduced rate for seniors, children and university students, with gentle techniques tailored to you." },
    { category: "addons", name: "Body Scrub (add on)", duration: "5 to 30 min", price: "from $10",
      desc: "Add a full body or back scrub to any treatment to exfoliate and moisturize the skin." },

    { category: "facials", name: "Aqua Hydration Facial", duration: "60 min", price: "from $76.50",
      desc: "A hydrating facial using the Farmasi Aqua line, suited to all skin types and especially dry, dull or tired looking skin." },
    { category: "facials", name: "Express Facial", duration: "30 min", price: "$55",
      desc: "A quick refresh for your skin when time is short." },
    { category: "facials", name: "Back Facial", duration: "60 min", price: "$80",
      desc: "Cleansing, exfoliation and a nourishing mask for the skin on your back." },
    { category: "facials", name: "Booty Facial", duration: "60 min", price: "$85",
      desc: "A cleansing, exfoliating and hydrating skin treatment for the body." },

    { category: "reflexology", name: "Reflexology", duration: "30 to 60 min", price: "from $65",
      desc: "Focused work on the feet in a soothing, restful session." },

    { category: "reiki", name: "Reiki (In Person)", duration: "30 to 60 min", price: "from $60",
      desc: "A calm, gentle energy session in a quiet private space." },
    { category: "reiki", name: "Reiki & Massage", duration: "60 to 90 min", price: "from $95",
      desc: "Massage and Reiki together in one session for whole body relaxation." },
    { category: "reiki", name: "Reiki & Reflexology", duration: "90 min", price: "$135",
      desc: "Reflexology paired with Reiki for a deeply restful 90 minutes." },

    { category: "combos", name: "Massage & Facial", duration: "60 min", price: "$110",
      desc: "Body and skin care together in one convenient session." },
    { category: "combos", name: "60 min Reflexology & Massage", duration: "60 min", price: "$120",
      desc: "Reflexology and light massage focused on the feet and body." },
    { category: "combos", name: "90 min Reflexology & Massage", duration: "90 min", price: "$150",
      desc: "An extended reflexology and massage session to melt away tension." },
    { category: "combos", name: "Mini Spa Day: Facial & Massage", duration: "90 min", price: "$150",
      desc: "Facial and massage combined for a true mini spa day." },
    { category: "combos", name: "Gold Spa Pampering Package", duration: "2 hr 35 min", price: "$270",
      desc: "Our signature experience: full body scrub, massage, full facial and reflexology in one visit." }
  ],

  treatmentCategories: {
    massage: "Relaxation Massage",
    facials: "Facials & Skincare",
    reflexology: "Reflexology",
    reiki: "Reiki",
    combos: "Spa Combinations",
    addons: "Add Ons"
  },

  /* ---------- PREPAID PACKAGES (sold on Fresha) ---------- */
  packages: [
    { name: "VIP 60", includes: "5 × 60 minute Relaxation Massage", price: "$320", link: "packages" }
  ],

  /* ---------- ETSY PRODUCTS ----------
     collection: kids | moms
     status: available | hidden
     image: the Etsy photo address (right click the photo on Etsy, "Copy image address").
     To add a product, copy one block, paste it below, and change the details. */
  products: [
    // Holistic Kids
    { collection: "kids", type: "Printables", name: "Calm Down Corner Printable Kit (Digital)", price: "$8.99", featured: true, digital: true,
      url: "https://www.etsy.com/ca/listing/4639333756", image: "https://i.etsystatic.com/33782962/r/il/7fc6e1/9033688900/il_570xN.9033688900_6jns.jpg",
      desc: "Pip's calm corner tools: feelings weather, body check, Bunny Breaths and more. Instant download, Letter and A4." },
    { collection: "kids", type: "Printables", name: "Feelings Check In Chart (Digital)", price: "$4.49", featured: true, digital: true,
      url: "https://www.etsy.com/ca/listing/4639341769", image: "https://i.etsystatic.com/33782962/r/il/b05c1f/9081499975/il_570xN.9081499975_5e0p.jpg",
      desc: "Help little ones name how they feel with Pip. Instant download, print at home, Letter and A4." },
    { collection: "kids", type: "Merchandise", name: "Pip & Friends Kids Blanket", price: "$43.93", featured: true,
      url: "https://www.etsy.com/ca/listing/4607600820", image: "https://i.etsystatic.com/33782962/r/il/fbe081/8780571542/il_570xN.8780571542_2tt6.jpg",
      desc: "Big Feelings, Brave Hearts plush throw with Pip, Moss, Lumi and Sunny. Made for the calm corner." },
    { collection: "kids", type: "Merchandise", name: "I Am Loved Bunny Plush", price: "$29.99", featured: true,
      url: "https://www.etsy.com/ca/listing/4607577535", image: "https://i.etsystatic.com/33782962/r/il/41da19/8780959436/il_570xN.8780959436_s361.jpg",
      desc: "Pip the Bunny comfort plush with tee, for big feelings." },
    { collection: "kids", type: "Merchandise", name: "I Am Loved Mug", price: "$16.99", featured: true,
      url: "https://www.etsy.com/ca/listing/4607574925", image: "https://i.etsystatic.com/33782962/r/il/76585f/8828839157/il_570xN.8828839157_alpy.jpg",
      desc: "Pip the Bunny affirmation mug. A thoughtful gift for parents and teachers." },
    { collection: "kids", type: "Affirmations", name: "Pip & Friends Affirmation Sticker Sheet", price: "$11.80", featured: true,
      url: "https://www.etsy.com/ca/listing/4607590790", image: "https://i.etsystatic.com/33782962/r/il/8db85d/8780375884/il_570xN.8780375884_kiri.jpg",
      desc: "Ten feelings stickers including Bunny Breaths, I Am Loved and I Can Pause." },
    { collection: "kids", type: "Affirmations", name: "Bunny Breaths Sticker", price: "$5.99",
      url: "https://www.etsy.com/ca/listing/4607543141", image: "https://i.etsystatic.com/33782962/r/il/bbba4f/8826634013/il_570xN.8826634013_esxh.jpg",
      desc: "Smell the flower, blow the dandelion. A calm breathing reminder with Pip and Moss." },
    { collection: "kids", type: "Affirmations", name: "I Can Pause Sticker", price: "$5.99",
      url: "https://www.etsy.com/ca/listing/4607587354", image: "https://i.etsystatic.com/33782962/r/il/1ad722/8778996342/il_570xN.8778996342_djts.jpg",
      desc: "Moss the Turtle calm down sticker." },
    { collection: "kids", type: "Affirmations", name: "RED Is a Feeling, Not a Fault Sticker", price: "$5.99",
      url: "https://www.etsy.com/ca/listing/4607586410", image: "https://i.etsystatic.com/33782962/r/il/945537/8826816297/il_570xN.8826816297_skxo.jpg",
      desc: "Pip the Bunny big feelings sticker." },
    { collection: "kids", type: "Affirmations", name: "My Voice Is Important Sticker", price: "$5.99",
      url: "https://www.etsy.com/ca/listing/4607585764", image: "https://i.etsystatic.com/33782962/r/il/d25c40/8778983214/il_570xN.8778983214_8v8y.jpg",
      desc: "Sunny the Bird affirmation sticker." },
    { collection: "kids", type: "Affirmations", name: "I Can Ask for Help Sticker", price: "$5.99",
      url: "https://www.etsy.com/ca/listing/4607563677", image: "https://i.etsystatic.com/33782962/r/il/509541/8826804859/il_570xN.8826804859_52d3.jpg",
      desc: "Lumi the Bee affirmation sticker." },
    { collection: "kids", type: "Affirmations", name: "I Don't Have to Carry This Alone Sticker", price: "$5.99",
      url: "https://www.etsy.com/ca/listing/4607584340", image: "https://i.etsystatic.com/33782962/r/il/29c4e8/8826799075/il_570xN.8826799075_6vly.jpg",
      desc: "Moss the Turtle affirmation sticker." },
    { collection: "kids", type: "Affirmations", name: "I Can Have Big Feelings and Make It Through Sticker", price: "$5.99",
      url: "https://www.etsy.com/ca/listing/4607563164", image: "https://i.etsystatic.com/33782962/r/il/588a6c/8826627323/il_570xN.8826627323_c977.jpg",
      desc: "Pip the Bunny affirmation sticker." },
    { collection: "kids", type: "Affirmations", name: "My Feelings Matter Sticker", price: "$5.99",
      url: "https://www.etsy.com/ca/listing/4607541859", image: "https://i.etsystatic.com/33782962/r/il/dc9f71/8826624109/il_570xN.8826624109_o3hg.jpg",
      desc: "Pip the Bunny affirmation sticker." },
    { collection: "kids", type: "Affirmations", name: "I Am Safe Right Now Sticker", price: "$5.99",
      url: "https://www.etsy.com/ca/listing/4607561762", image: "https://i.etsystatic.com/33782962/r/il/48591d/8778787488/il_570xN.8778787488_hn2h.jpg",
      desc: "Pip the Bunny affirmation sticker." },
    { collection: "kids", type: "Affirmations", name: "I Am Loved Sticker", price: "$5.99",
      url: "https://www.etsy.com/ca/listing/4607560524", image: "https://i.etsystatic.com/33782962/r/il/f94532/8778775782/il_570xN.8778775782_g9oj.jpg",
      desc: "Pip the Bunny affirmation sticker." },
    { collection: "kids", type: "Apparel", name: "I Can Pause, I Can Breathe Kids T Shirt", price: "$23.99",
      url: "https://www.etsy.com/ca/listing/4607538477", image: "https://i.etsystatic.com/33782962/r/il/54c3b3/8778767308/il_570xN.8778767308_51l6.jpg",
      desc: "Calm coping skills tee featuring Pip & Friends." },
    { collection: "kids", type: "Apparel", name: "My Feelings Matter Kids T Shirt", price: "$23.99",
      url: "https://www.etsy.com/ca/listing/4607537741", image: "https://i.etsystatic.com/33782962/r/il/db8632/8826587807/il_570xN.8826587807_7s6o.jpg",
      desc: "Pip & Friends feelings tee." },
    { collection: "kids", type: "Apparel", name: "I Am Loved Kids T Shirt", price: "$23.99",
      url: "https://www.etsy.com/ca/listing/4607557998", image: "https://i.etsystatic.com/33782962/r/il/23a3a0/8826581075/il_570xN.8826581075_4ljs.jpg",
      desc: "Big feelings affirmation tee with Pip the Bunny." },
    { collection: "kids", type: "Apparel", name: "Bunny Breaths Kids T Shirt", price: "$23.99",
      url: "https://www.etsy.com/ca/listing/4607536281", image: "https://i.etsystatic.com/33782962/r/il/4450b4/8826574097/il_570xN.8826574097_lpim.jpg",
      desc: "Calm breathing tee with Pip and Moss." },

    // Self Care for Moms
    { collection: "moms", type: "Journals & Workbooks", name: "Moon Mama Self Care Journal", price: "$19.87", featured: true,
      url: "https://www.etsy.com/ca/listing/4607726321", image: "https://i.etsystatic.com/33782962/r/il/33daca/8780601268/il_570xN.8780601268_h6g9.jpg",
      desc: "Gratitude and daily reflection journal for moms." },
    { collection: "moms", type: "Cozy Gifts", name: "Moon Mama Hooded Blanket", price: "$59.99", featured: true,
      url: "https://www.etsy.com/ca/listing/4392294052", image: "https://i.etsystatic.com/33782962/r/il/7002b6/8780865298/il_570xN.8780865298_4m22.jpg",
      desc: "Wearable snuggle blanket. A rest gift for mama." },
    { collection: "moms", type: "Cozy Gifts", name: "Moon Mama Hoodie", price: "$44.99", featured: true,
      url: "https://www.etsy.com/ca/listing/4392312329", image: "https://i.etsystatic.com/33782962/r/il/fe1358/8828716149/il_570xN.8828716149_55oc.jpg",
      desc: "Cozy Calm Mama sweatshirt." },
    { collection: "moms", type: "Home & Ritual", name: "Moon Mama Soy Candle", price: "$18.65",
      url: "https://www.etsy.com/ca/listing/4607744152", image: "https://i.etsystatic.com/33782962/r/il/70363b/8780916880/il_570xN.8780916880_od10.jpg",
      desc: "Relaxing 9 oz soy candle for quiet moments." },
    { collection: "moms", type: "Cozy Gifts", name: "Moon Mama Mug", price: "$19.99",
      url: "https://www.etsy.com/ca/listing/4392284632", image: "https://i.etsystatic.com/33782962/r/il/6146c6/7366588567/il_570xN.7366588567_m7b1.jpg",
      desc: "Moon phase coffee mug in 11 oz or 15 oz." },
    { collection: "moms", type: "Journals & Workbooks", name: "7 Day Gratitude Workbook (Digital)", price: "$9.99", digital: true,
      url: "https://www.etsy.com/ca/listing/1660778487", image: "https://i.etsystatic.com/33782962/r/il/dd37b3/5685779820/il_570xN.5685779820_3wil.jpg",
      desc: "Printable reflective planner with daily mindfulness prompts." },
    { collection: "moms", type: "Journals & Workbooks", name: "30 Day Glow Up Challenge Workbook (Digital)", price: "$22.22", digital: true,
      url: "https://www.etsy.com/ca/listing/1661062859", image: "https://i.etsystatic.com/33782962/r/il/31870b/5686995570/il_570xN.5686995570_toxs.jpg",
      desc: "Daily self care planner and positive mindset guide." },
    { collection: "moms", type: "Journals & Workbooks", name: "Adult Colouring Pages for Mindfulness (Digital)", price: "$2.22", digital: true, featured: true,
      url: "https://www.etsy.com/ca/listing/1330840794", image: "https://i.etsystatic.com/33782962/r/il/d10bbe/4385968149/il_570xN.4385968149_374a.jpg",
      desc: "Printable relaxation colouring pages for adults and teens." },
    { collection: "moms", type: "Home & Ritual", name: "Full Moon Ritual Candle", price: "$33.00",
      url: "https://www.etsy.com/ca/listing/1173867943", image: "https://i.etsystatic.com/33782962/r/il/ee08f0/7404588424/il_570xN.7404588424_1vqn.jpg",
      desc: "Soy wax candle, Reiki charged." },
    { collection: "moms", type: "Home & Ritual", name: "New Moon Ritual Candle", price: "$25.99",
      url: "https://www.etsy.com/ca/listing/1156729019", image: "https://i.etsystatic.com/33782962/r/il/351f79/7319687324/il_570xN.7319687324_omn9.jpg",
      desc: "Vegan soy wax candle for new beginnings." },
    { collection: "moms", type: "Home & Ritual", name: "Scented Soy Candle, 13.75 oz", price: "$44.00",
      url: "https://www.etsy.com/ca/listing/1352162653", image: "https://i.etsystatic.com/33782962/r/il/a962c2/7404584872/il_570xN.7404584872_pb93.jpg",
      desc: "Large scented candle for slow evenings." }
    // Not shown on the website (owner review): two holiday candles referencing a film title, engraved chopping board.
  ],

  /* ---------- HOLISTIC KIDS ---------- */
  kids: {
    characters: [
      { name: "Pip the Bunny", note: "Big feelings, bunny breaths and reminders that you are loved." },
      { name: "Moss the Turtle", note: "Slow down, pause, and remember you don't carry it alone." },
      { name: "Lumi the Bee", note: "It is brave to ask for help." },
      { name: "Sunny the Bird", note: "Your voice is important." }
    ],
    // status: available | coming-soon. Add buyUrl when a book is for sale.
    books: [
      { name: "When My Feelings Go RED: Colouring & Self Soothing Activity Book", status: "available",
        format: "Paperback · 36 pages · Ages 4 to 10", price: "$14.99",
        buyUrl: "https://www.amazon.ca/dp/B0HPZCN8ND", buyLabel: "Buy on Amazon",
        sampleUrl: "https://read.amazon.ca/sample/B0HPZCN8ND?clientId=share",
        desc: "Colouring pages, drawing prompts and gentle choices with Pip, Lumi, Moss and Sunny, plus pages for grown ups." },
      { name: "When Goodbyes Feel Hard: A Little Story for Big Feelings", status: "available",
        format: "Kindle eBook · Holistic Kids Book 1 · Ages 4 to 10", price: "$5.99",
        buyUrl: "https://www.amazon.ca/dp/B0HQ1R68H1", buyLabel: "Buy on Amazon",
        videoUrl: "https://youtu.be/7xyz7lXyviI",
        desc: "Pip Bunny learns ways to notice big feelings, stay connected and ask for help, with Bunny Breaths and a Circle of Support." }
    ],
    // Newest first. The first episode plays on the Holistic Kids page; the rest show as buttons.
    episodes: [
      { id: "Fo3BkbqrOUs", title: "Episode 3: Can I Play Too?" },
      { id: "Y3Qjzco4nOI", title: "Episode 2: What If I Miss You?" },
      { id: "7xyz7lXyviI", title: "Episode 1: When Goodbyes Feel Hard" }
    ],
    video: { id: "7xyz7lXyviI", title: "When Goodbyes Feel Hard | Pip's Brave Heart Adventures, Episode 1", url: "https://youtu.be/7xyz7lXyviI" },
    // Digital resources in development. Shown as "Coming soon" with a notify form.
    upcoming: [
      "Printable affirmation cards",
      "Children's guided breathing and meditation audio",
      "Mindfulness activity bundles for home and classroom",
      "Parent and child mindfulness workshops (online)",
      "Bulk resource bundles for schools and organizations"
    ]
  },

  /* ---------- WELLNESS EDUCATION & COURSES ----------
     status: available | waitlist | coming-soon
     When a course opens, change status to "available" and add enrollUrl and price. */
  courses: [
    { name: "Reiki Level 1 & 2 Private Training & Certification", format: "Private, in person · Oshawa studio", status: "available",
      price: "$440", enrollUrl: "https://l.fresha.com/0c4rtb9q6", featured: true,
      summary: "Complete Level 1 and Level 2 in focused, one on one training over two days, with hands on practice and guidance for setting up your own Reiki practice.",
      outcomes: ["Level 1 and Level 2 Reiki training", "Attunements and certification", "Hands on practice with personal feedback", "Guidance for starting a Reiki business"] },
    { name: "Reiki Level 1", format: "Private, in person · Oshawa studio", status: "available",
      price: "$220", enrollUrl: "https://l.fresha.com/0c4rtb9q6",
      summary: "The foundations of Reiki: core principles and gentle hands on techniques, with personal guidance.",
      outcomes: ["Reiki history and principles", "Self Reiki practice", "Hand positions and session flow", "Grounding and daily practice"] },
    { name: "Reiki Level 2", format: "Private, in person · Oshawa studio", status: "available",
      price: "$250", enrollUrl: "https://l.fresha.com/0c4rtb9q6", prerequisite: "Reiki Level 1",
      summary: "Deepen your practice one on one, with in depth guidance, attunement, certification and coaching to help you launch your own Reiki practice.",
      outcomes: ["Level 2 attunement", "Certification", "Offering sessions to others", "Coaching to launch your practice"] },
    { name: "Reiki Master Training", format: "Private, in person", status: "waitlist", price: "", enrollUrl: "", prerequisite: "Reiki Level 2",
      summary: "Advanced training for experienced practitioners. Join the waitlist to hear when dates open." },
    { name: "Online Reiki Courses", format: "Online, self paced", status: "coming-soon", price: "", enrollUrl: "",
      summary: "Self paced online versions of Reiki Level 1 and Level 2 for students outside Durham Region." },
    { name: "Guided Meditation Library", format: "Digital audio", status: "coming-soon", price: "", enrollUrl: "",
      summary: "Short guided meditations for rest, stress and sleep." }
  ]

};
