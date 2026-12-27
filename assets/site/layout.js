/* One Stop Therapy Shop: shared layout and content rendering.
   Reads everything from assets/site/config.js. Owners do not need to edit this file.
   Pages declare their division with <body class="wellness|kids|parent"> and
   place data-render="..." containers where content should appear. */
(function () {
  var C = window.OSTS;
  if (!C) return;
  var B = C.business, F = C.fresha;
  var body = document.body;
  var div = body.classList.contains('kids') ? 'kids' : body.classList.contains('wellness') ? 'wellness' : 'parent';
  var path = location.pathname.replace(/index\.html$/, '');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function freshaUrl(k) { return F[k] || F.booking; }
  var ext = ' target="_blank" rel="noopener"';

  /* ---------- Header ---------- */
  var NAV = {
    parent: [
      ['/#personal-coaching', 'Coaching'], ['/career/', 'Career'], ['/holistic-coaching/', 'Coaching & Reiki'], ['/wellness/', 'Spa'], ['/wellness/packages/', 'Gift Cards'],
      ['/wellness/education/', 'Reiki Academy'], ['/wellness/holistic-kids/', 'Holistic Kids'], ['/mindful-living/', 'Mindful Living']
    ],
    wellness: [
      ['/holistic-coaching/', 'Holistic Coaching'], ['/wellness/treatments/', 'Spa Treatments'], ['/wellness/education/', 'Reiki Academy'],
      ['/wellness/holistic-kids/', 'Holistic Kids'], ['/wellness/shop/', 'Shop'], ['/wellness/packages/', 'Gift Cards'],
      ['/wellness/about/', 'About']
    ],
    kids: [
      ['/wellness/holistic-kids/', 'Holistic Kids'], ['/wellness/holistic-kids/#books', 'Books'], ['/wellness/holistic-kids/shop/', 'Shop'],
      ['/wellness/holistic-kids/#parents', 'Parents & Caregivers'], ['/wellness/holistic-kids/partnerships/', 'Partnerships'],
      ['/', 'One Stop Therapy Shop']
    ]
  };
  var FL = C.flagship || {};
  var flagHref = FL.bookingUrl || ((FL.page || '/holistic-coaching/') + '#book');
  var flagExt = FL.bookingUrl ? ext : '';
  var SUB = { parent: 'Coaching & Wellness', wellness: 'Wellness & Spa', kids: 'Holistic Kids' };
  var CTA = {
    parent: '<a class="btn btn-primary btn-sm" href="' + esc(flagHref) + '"' + flagExt + ' data-track="call-nav">Book a Free Call</a>',
    wellness: path.indexOf('/holistic-coaching/') === 0
      ? '<a class="btn btn-primary btn-sm" href="' + esc(flagHref) + '"' + flagExt + '>Book a Session</a>'
      : '<a class="btn btn-primary btn-sm" href="' + esc(F.booking) + '"' + ext + ' data-track="book-nav">Book Now</a>',
    kids: '<a class="btn btn-primary btn-sm" href="/wellness/holistic-kids/shop/">Shop Holistic Kids</a>'
  };

  var header = document.querySelector('[data-site="header"]');
  if (header) {
    var links = NAV[div].map(function (l) {
      var cur = (l[0] === path) ? ' aria-current="page"' : '';
      return '<a href="' + l[0] + '"' + cur + '>' + esc(l[1]) + '</a>';
    }).join('');
    var promo = (C.promo && C.promo.show && div !== 'parent')
      ? '<div class="promo">' + esc(C.promo.text) + '<a href="' + esc(C.promo.link) + '">' + esc(C.promo.linkText) + ' →</a></div>' : '';
    header.outerHTML =
      '<a class="skip" href="#main">Skip to content</a>' +
      '<div class="parentbar"><div class="wrap">' +
        '<a class="home" href="/"><span aria-hidden="true">♛</span> <span class="pb-home-txt">One Stop Therapy Shop</span></a>' +
        '<div><a href="/holistic-coaching/">Holistic Coaching</a><a href="/wellness/">Spa</a><a href="/career/">Career</a></div>' +
      '</div></div>' + promo +
      '<header class="hdr"><div class="wrap">' +
        '<a class="brand" href="' + (div === 'parent' ? '/' : div === 'kids' ? '/wellness/holistic-kids/' : '/wellness/') + '">' +
          '<img src="/assets/osts-circle-logo.png" alt="" width="44" height="44">' +
          '<div><b>One Stop Therapy Shop</b><span>' + SUB[div] + '</span></div></a>' +
        '<button class="ham" aria-label="Open menu" aria-expanded="false" aria-controls="sitenav"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
        '<nav class="nav" id="sitenav" aria-label="Main">' + links + CTA[div] + '</nav>' +
      '</div></header>';
    var ham = document.querySelector('.ham'), nav = document.getElementById('sitenav');
    ham.addEventListener('click', function () { var o = nav.classList.toggle('open'); ham.setAttribute('aria-expanded', o); });
  }

  /* ---------- Footer ---------- */
  var footer = document.querySelector('[data-site="footer"]');
  if (footer) {
    var soc = [];
    Object.keys(B.social).forEach(function (k) { if (B.social[k]) soc.push('<a href="' + esc(B.social[k]) + '"' + ext + '>' + ({ youtube: 'YouTube', tiktok: 'TikTok', linkedin: 'LinkedIn' }[k] || k.charAt(0).toUpperCase() + k.slice(1)) + '</a>'); });
    footer.outerHTML =
      '<footer class="ftr"><div class="wrap"><div class="cols">' +
        '<div><h4>One Stop Therapy Shop</h4><p>' + esc(B.tagline) + '</p><p style="margin-top:10px">Serving clients since ' + B.founded + '. Wellness studio in ' + esc(B.city) + ', by appointment only. Career services available remotely across Canada.</p>' +
          '<p style="margin-top:14px"><a href="mailto:' + esc(B.email) + '">' + esc(B.email) + '</a><br><a href="' + esc(B.phoneLink) + '">' + esc(B.phone) + '</a></p>' +
          '<p style="margin-top:12px;display:flex;gap:14px;flex-wrap:wrap">' + soc.join('') + '</p></div>' +
        '<div><h4>Coaching & Wellness</h4><ul>' +
          '<li><a href="/#personal-coaching">Coaching with Sam</a></li><li><a href="/holistic-coaching/">Coaching & Reiki Session</a></li><li><a href="/wellness/treatments/">Spa Treatments</a></li><li><a href="/wellness/packages/">Packages & Gift Cards</a></li>' +
          '<li><a href="/wellness/education/">Reiki Academy</a></li><li><a href="/wellness/shop/">Shop</a></li>' +
          '<li><a href="/mindful-living/">Mindful Living</a></li><li><a href="/wellness/self-care-for-moms/">Self Care for Moms</a></li><li><a href="/wellness-resources.html">Wellness Articles</a></li>' +
          '<li><a href="' + esc(F.booking) + '"' + ext + '>Book on Fresha</a></li></ul></div>' +
        '<div><h4>Holistic Kids</h4><ul>' +
          '<li><a href="/wellness/holistic-kids/">Holistic Kids Home</a></li><li><a href="/wellness/holistic-kids/shop/">Kids Shop</a></li>' +
          '<li><a href="/wellness/holistic-kids/#books">Books</a></li><li><a href="/wellness/holistic-kids/partnerships/">Schools & Partners</a></li></ul></div>' +
        '<div><h4>Career Coaching</h4><ul>' +
          '<li><a href="/career/">Career Coaching Home</a></li><li><a href="/resume-services.html">Resume Services</a></li>' +
          '<li><a href="/shop.html">Template Shop</a></li><li><a href="/career-resources.html">Career Resources</a></li>' +
          '<li><a href="/about/samantha-russell.html">About Sam</a></li></ul></div>' +
      '</div>' +
      '<p class="disclaimer">Relaxation massage services are non RMT and are not registered massage therapy. Holistic coaching, energy healing, Reiki, card readings and Holistic Kids resources are offered as wellness education and personal development. They are not psychotherapy, counselling, or medical or psychological treatment, and do not replace care from a qualified professional.</p>' +
      '<div class="base"><span>© ' + new Date().getFullYear() + ' One Stop Therapy Shop. All rights reserved.</span>' +
        '<span><a href="/privacy-policy.html">Privacy Policy</a> · <a href="/terms.html">Terms</a></span></div>' +
      '</div></footer>';
  }

  /* ---------- Sticky mobile booking bar (wellness only) ---------- */
  if (div === 'wellness' && !body.hasAttribute('data-no-bookbar')) {
    var bar = document.createElement('div');
    bar.className = 'bookbar';
    var onFlag = path.indexOf('/holistic-coaching/') === 0;
    bar.innerHTML = '<a class="btn btn-primary" href="' + esc(onFlag ? flagHref : F.booking) + '"' + (onFlag ? flagExt : ext) + '>' + (onFlag ? 'Book Your Session' : 'Book Now') + '</a><a class="btn btn-ghost" href="' + esc(F.gifts) + '"' + ext + '>Gift Cards</a>';
    body.appendChild(bar); body.classList.add('has-bookbar');
  }

  /* ---------- Simple bindings ---------- */
  document.querySelectorAll('[data-flagship]').forEach(function (a) { a.href = flagHref; if (FL.bookingUrl) { a.target = '_blank'; a.rel = 'noopener'; } });
  document.querySelectorAll('[data-fresha]').forEach(function (a) { a.href = freshaUrl(a.getAttribute('data-fresha')); a.target = '_blank'; a.rel = 'noopener'; });
  document.querySelectorAll('[data-bind]').forEach(function (el) {
    var k = el.getAttribute('data-bind');
    var v = { rating: F.rating, reviews: F.reviewCount, verified: F.verifiedOn, email: B.email, phone: B.phone, city: B.city }[k];
    if (v != null) el.textContent = v;
  });

  /* ---------- Renderers ---------- */
  var R = {};

  R.menu = function (el) {
    var cats = (el.getAttribute('data-cats') || Object.keys(C.treatmentCategories).join(',')).split(',');
    var html = '';
    cats.forEach(function (cat) {
      var items = C.treatments.filter(function (t) { return t.category === cat && t.show !== false; });
      if (!items.length) return;
      html += '<div class="menu-cat">' + (cats.length > 1 ? '<h3>' + esc(C.treatmentCategories[cat]) + '</h3>' : '');
      items.forEach(function (t) {
        html += '<div class="menu-item"><div><h4>' + esc(t.name) + '</h4><div class="meta">' + esc(t.duration) + '</div></div>' +
          '<div class="price">' + esc(t.price) + '</div><p>' + esc(t.desc) + '</p>' +
          '<a class="btn btn-ghost btn-sm book" href="' + esc(F.booking) + '"' + ext + ' aria-label="Book ' + esc(t.name) + ' on Fresha">Book</a></div>';
      });
      html += '</div>';
    });
    html += '<p class="small">Prices in CAD, as listed on Fresha (verified ' + esc(F.verifiedOn) + '). Live prices and availability are shown when you book.</p>';
    el.innerHTML = html;
  };

  R.reviews = function (el) {
    var n = +(el.getAttribute('data-limit') || 3);
    el.innerHTML = C.reviews.slice(0, n).map(function (r) {
      return '<figure class="review"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><q>' + esc(r.text) + '</q>' +
        '<figcaption class="who">' + esc(r.name) + ' · ' + esc(r.service) + ' · via Fresha</figcaption></figure>';
    }).join('');
  };

  R.packages = function (el) {
    el.innerHTML = C.packages.filter(function (p) { return p.show !== false; }).map(function (p) {
      return '<div class="card"><span class="eyebrow">Prepaid package</span><h3>' + esc(p.name) + '</h3><p>' + esc(p.includes) + '</p>' +
        '<p style="font-family:var(--serif);font-size:1.6rem;color:var(--espresso);margin-top:10px">' + esc(p.price) + '</p>' +
        '<a class="btn btn-primary" href="' + esc(freshaUrl(p.link)) + '"' + ext + '>Buy on Fresha</a></div>';
    }).join('');
  };

  function productCard(p) {
    return '<article class="prod" data-type="' + esc(p.type) + '">' +
      '<a class="ph" href="' + esc(p.url) + '"' + ext + ' tabindex="-1" aria-hidden="true"><img loading="lazy" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" width="570" height="428"></a>' +
      '<div class="body"><span class="type">' + esc(p.type) + (p.digital ? ' · Digital' : '') + '</span><h4>' + esc(p.name) + '</h4><p>' + esc(p.desc) + '</p>' +
      '<div class="foot"><span class="price">' + esc(p.price) + ' CAD</span><a class="btn btn-primary btn-sm" href="' + esc(p.url) + '"' + ext + ' aria-label="Buy ' + esc(p.name) + ' on Etsy">Buy on Etsy</a></div></div></article>';
  }

  R.products = function (el) {
    var col = el.getAttribute('data-collection'), feat = el.hasAttribute('data-featured'), lim = +(el.getAttribute('data-limit') || 0);
    var list = C.products.filter(function (p) { return p.show !== false && p.status !== 'hidden' && (!col || p.collection === col) && (!feat || p.featured); });
    if (lim) list = list.slice(0, lim);
    var cols = el.getAttribute('data-cols') || '3';
    var grid = '<div class="grid g' + cols + ' prod-grid">' + list.map(productCard).join('') + '</div>';
    if (el.hasAttribute('data-filters')) {
      var types = []; list.forEach(function (p) { if (types.indexOf(p.type) < 0) types.push(p.type); });
      var f = '<div class="filters" role="group" aria-label="Filter products"><button type="button" aria-pressed="true" data-f="">All</button>' +
        types.map(function (t) { return '<button type="button" aria-pressed="false" data-f="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div>';
      el.innerHTML = f + grid;
      el.querySelectorAll('.filters button').forEach(function (b) {
        b.addEventListener('click', function () {
          el.querySelectorAll('.filters button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
          var v = b.getAttribute('data-f');
          el.querySelectorAll('.prod').forEach(function (p) { p.style.display = (!v || p.getAttribute('data-type') === v) ? '' : 'none'; });
        });
      });
    } else el.innerHTML = grid;
  };

  var STATUS = { available: ['open', 'Available now'], waitlist: ['', 'Join the waitlist'], 'coming-soon': ['soon', 'Coming soon'] };

  R.courses = function (el) {
    var want = el.getAttribute('data-status');
    el.innerHTML = C.courses.filter(function (c) {
      if (c.show === false) return false;
      if (want === 'available') return c.status === 'available';
      if (want === 'future') return c.status !== 'available';
      return true;
    }).map(function (c) {
      var s = STATUS[c.status] || STATUS['coming-soon'];
      var cta = c.status === 'available' && c.enrollUrl
        ? '<p style="font-family:var(--serif);font-size:1.7rem;color:var(--espresso);margin-top:12px">' + esc(c.price) + ' <span class="small">CAD</span></p><a class="btn btn-primary btn-sm" href="' + esc(c.enrollUrl) + '"' + ext + '>Book on Fresha</a>'
        : '<a class="btn btn-ghost btn-sm" href="#waitlist" data-course="' + esc(c.name) + '">' + (c.status === 'waitlist' ? 'Join the waitlist' : 'Notify me') + '</a>';
      return '<div class="card course"><span class="chip ' + s[0] + '">' + s[1] + '</span><h3 style="margin-top:12px">' + esc(c.name) + '</h3>' +
        '<div class="meta">' + esc(c.format) + (c.prerequisite ? ' · Prerequisite: ' + esc(c.prerequisite) : '') + '</div><p>' + esc(c.summary) + '</p>' +
        (c.outcomes ? '<ul>' + c.outcomes.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' : '') + cta + '</div>';
    }).join('');
    el.querySelectorAll('[data-course]').forEach(function (a) {
      a.addEventListener('click', function () { var sel = document.querySelector('#waitlist select[name="course"]'); if (sel) sel.value = a.getAttribute('data-course'); });
    });
    var sel = document.querySelector('#waitlist select[name="course"]');
    if (sel) sel.innerHTML = C.courses.filter(function (c) { return c.status !== 'available'; }).map(function (c) { return '<option>' + esc(c.name) + '</option>'; }).join('') + '<option>Holistic Kids resources</option><option>Not sure yet</option>';
  };

  R.books = function (el) {
    el.innerHTML = C.kids.books.filter(function (b) { return b.show !== false; }).map(function (b) {
      var s = STATUS[b.status] || STATUS['coming-soon'];
      var cta = b.status === 'available' && b.buyUrl
        ? '<a class="btn btn-primary btn-sm" href="' + esc(b.buyUrl) + '"' + ext + '>' + esc(b.buyLabel || 'Buy the book') + (b.price ? ' · ' + esc(b.price) : '') + '</a>' +
          (b.sampleUrl ? ' <a class="btn btn-ghost btn-sm" href="' + esc(b.sampleUrl) + '"' + ext + '>Read a sample</a>' : '') +
          (b.videoUrl ? ' <a class="btn btn-ghost btn-sm" href="' + esc(b.videoUrl) + '"' + ext + '>Watch on YouTube</a>' : '')
        : '<a class="btn btn-ghost btn-sm" href="#notify">Tell me when it’s out</a>';
      return '<div class="card"><span class="chip ' + s[0] + '">' + s[1] + '</span><h3 style="margin-top:12px">' + esc(b.name) + '</h3>' +
        (b.format ? '<p class="small" style="margin-bottom:6px">' + esc(b.format) + '</p>' : '') + '<p>' + esc(b.desc) + '</p>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">' + cta + '</div></div>';
    }).join('');
  };

  R.video = function (el) {
    var eps = C.kids.episodes || (C.kids.video ? [C.kids.video] : []); if (!eps.length) return;
    function frame(v) { return '<div style="position:relative;padding-top:56.25%;border-radius:24px;overflow:hidden;box-shadow:var(--shadow)">' +
      '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(v.id) + '" title="' + esc(v.title) + '" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>'; }
    el.innerHTML = '<div class="ep-frame">' + frame(eps[0]) + '</div>' + (eps.length > 1 ? '<div class="ep-list" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">' +
      eps.map(function (v, i) { return '<button type="button" class="btn btn-ghost btn-sm" data-ep="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(v.title) + '</button>'; }).join('') + '</div>' : '');
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ep]'); if (!b) return;
      el.querySelector('.ep-frame').innerHTML = frame(eps[+b.getAttribute('data-ep')]);
      el.querySelectorAll('[data-ep]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    });
  };

  R.characters = function (el) {
    el.innerHTML = C.kids.characters.map(function (c) { return '<div class="char"><h3>' + esc(c.name) + '</h3><p>' + esc(c.note) + '</p></div>'; }).join('');
  };

  R.upcoming = function (el) {
    el.innerHTML = '<ul style="margin-left:18px;color:var(--kid-ink)">' + C.kids.upcoming.map(function (u) { return '<li style="margin:6px 0">' + esc(u) + '</li>'; }).join('') + '</ul>';
  };

  document.querySelectorAll('[data-render]').forEach(function (el) { var fn = R[el.getAttribute('data-render')]; if (fn) fn(el); });

  /* ---------- Optional analytics: GA4 + click tracking for booking and purchase links ---------- */
  var ga = C.analytics && C.analytics.ga4Id;
  if (ga) {
    var gs = document.createElement('script'); gs.async = true; gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ga); document.head.appendChild(gs);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', ga);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || !window.gtag) return;
    var h = a.href, kind = /fresha\./.test(h) ? 'booking_click' : /etsy\.com/.test(h) ? 'etsy_click' : /amazon\.|a\.co\//.test(h) ? 'book_click' : /paypal\./.test(h) ? 'paypal_click' : /youtu/.test(h) ? 'video_click' : null;
    if (kind) gtag('event', kind, { link_url: h, link_text: (a.innerText || '').trim().slice(0, 80), page_path: location.pathname });
  });

  /* ---------- Forms: set redirect back to the thank you page on this domain ---------- */
  document.querySelectorAll('form[data-osts-form]').forEach(function (f) {
    f.action = B.formEndpoint;
    var nx = f.querySelector('input[name="_next"]');
    if (nx) nx.value = location.origin + '/thank-you.html';
  });
})();
