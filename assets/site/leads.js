/* Lead forms: send without leaving the page, and never lose an inquiry silently. */
(function () {
  var TO = 'onestoptherapyshop@gmail.com', TEL = '905-244-5513';
  document.querySelectorAll('form[data-lead]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      if (!window.fetch || !window.FormData) return;
      e.preventDefault();
      var btn = f.querySelector('[type=submit]'), label = btn.textContent, fd = new FormData(f), next = f.getAttribute('data-next');
      if (fd.get('_honey')) return;
      var send = function () {
        return fetch('https://formsubmit.co/ajax/' + TO, { method: 'POST', body: fd, headers: { Accept: 'application/json' }, keepalive: true })
          .then(function (r) { return r.json().then(function (d) { if (!r.ok || String(d.success) !== 'true') throw 0; if (window.gtag) gtag('event', 'generate_lead', { form: f.id }); }); });
      };
      /* Free downloads open right away: the visitor never waits on the email service. */
      if (next) { send().catch(function () {}); btn.disabled = true; btn.textContent = 'Opening...'; setTimeout(function () { location.href = next; }, 1200); return; }
      btn.disabled = true; btn.textContent = 'Sending...';
      var done = false;
      function ok() {
        done = true; clearTimeout(timer);
        var p = document.createElement('p'); p.className = 'lead-ok'; p.setAttribute('role', 'status'); p.tabIndex = -1;
        p.textContent = 'Thank you. Your message has been sent and Sam will reply by email.';
        f.innerHTML = ''; f.appendChild(p); p.focus();
      }
      function trouble() {
        if (done) return; clearTimeout(timer);
        var lines = []; fd.forEach(function (v, k) { if (k.charAt(0) !== '_' && v) lines.push(k.replace(/_/g, ' ') + ': ' + v); });
        var box = f.querySelector('.lead-fail');
        if (!box) { box = document.createElement('p'); box.className = 'lead-fail'; box.setAttribute('role', 'alert'); btn.parentNode.insertBefore(box, btn); }
        box.innerHTML = 'Our form is slow right now. To be sure Sam gets this, <a>email it to her</a> with your details already filled in, or call <a href="tel:+19052445513">' + TEL + '</a>.';
        box.querySelector('a').href = 'mailto:' + TO + '?subject=' + encodeURIComponent(fd.get('_subject') || 'Website inquiry') + '&body=' + encodeURIComponent(lines.join('\n'));
        btn.disabled = false; btn.textContent = label;
      }
      var timer = setTimeout(trouble, 8000);
      send().then(ok, trouble);
    });
  });
})();
