// Formulář: posílá poptávku přes webhunter-admin (e-mail Zdeňkovi + uložení do administrace).
// Demo režim (site.formular.demo) nic neodesílá.
(function () {
  document.querySelectorAll('form.formular').forEach(function (f) {
    var stav = f.querySelector('.formular-stav');
    var t0 = Date.now();
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var endpoint = f.getAttribute('data-endpoint');
      var demo = f.getAttribute('data-demo') === '1';
      var hp = f.querySelector('.past input').value;
      if (demo || !endpoint) {
        stav.textContent = 'Ukázka formuláře: nic se neodesílá. Po spuštění webu bude zpráva doručena na e-mail firmy.';
        return;
      }
      var v = function (n) { var el = f.elements[n]; return el ? el.value.trim() : ''; };
      var btn = f.querySelector('button[type=submit]');
      btn.disabled = true;
      stav.textContent = 'Odesílám…';
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'dopyt', hp: hp, ms: Date.now() - t0, page: location.href,
          fields: { 'Jméno': v('jmeno'), 'E-mail': v('email'), 'Telefon': v('telefon'), 'Zpráva': v('zprava') }
        })
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var e = new Error(j.error || ''); e.kod = r.status; throw e; } }); })
        .then(function () { f.reset(); stav.textContent = 'Děkuji, zpráva odešla. Ozvu se vám co nejdřív.'; })
        .catch(function (er) {
          if (er && (er.kod === 400 || er.kod === 429) && er.message) { stav.textContent = er.message; return; }
          var m = document.querySelector('a[href^="mailto:"]');
          stav.textContent = 'Zprávu se teď nepodařilo odeslat. Napište mi prosím e-mailem' + (m ? ' na ' : '.');
          if (m) { var a = document.createElement('a'); a.href = m.getAttribute('href'); a.textContent = m.getAttribute('href').replace('mailto:', '').split('?')[0]; stav.appendChild(a); stav.appendChild(document.createTextNode('.')); }
        })
        .then(function () { btn.disabled = false; });
    });
  });
})();

// Jemné odkrytí sekcí při scrollu (bez knihoven).
(function () {
  var els = document.querySelectorAll('.zony div, .body li, .seznam-cary li, .protokol, .form-box, .galerie li, .cenik-sez li');
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (z) { z.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('v'); io.unobserve(e.target); } }); }, { threshold: .15 });
  els.forEach(function (e, i) { e.classList.add('rv'); e.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(e); });
})();
