(function () {
  var d = document, r = d.documentElement, $ = function (s) { return d.querySelector(s); }, all = function (s) { return [].slice.call(d.querySelectorAll(s)); };
  var save = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var L = $('#lang'), T = $('#theme'), tc = $('meta[name="theme-color"]');
  function paint() {
    var fr = r.getAttribute('data-lang') === 'fr', dk = r.getAttribute('data-theme') === 'dark', k = fr ? 'fr' : 'en';
    r.lang = k;
    L.textContent = fr ? 'EN' : 'FR'; L.setAttribute('aria-label', fr ? 'Switch to English' : 'Passer en français');
    T.textContent = dk ? (fr ? 'Clair' : 'Light') : (fr ? 'Sombre' : 'Dark');
    T.setAttribute('aria-label', dk ? (fr ? 'Passer en mode clair' : 'Switch to light mode') : (fr ? 'Passer en mode sombre' : 'Switch to dark mode'));
    d.title = d.body.getAttribute('data-t-' + k); tc.content = dk ? '#0C1511' : '#F1F3EC';
    all('[data-al-en]').forEach(function (e) { e.setAttribute('aria-label', e.getAttribute('data-al-' + k)); });
    all('[data-alt-en]').forEach(function (e) { e.alt = e.getAttribute('data-alt-' + k); });
  }
  L.onclick = function () { var fr = r.getAttribute('data-lang') === 'fr'; fr ? r.removeAttribute('data-lang') : r.setAttribute('data-lang', 'fr'); save('jma-lang', fr ? 'en' : 'fr'); paint(); };
  T.onclick = function () { var dk = r.getAttribute('data-theme') === 'dark'; dk ? r.removeAttribute('data-theme') : r.setAttribute('data-theme', 'dark'); save('jma-theme', dk ? 'light' : 'dark'); paint(); };
  // Un lien ?lang=fr garde la langue sur les pages suivantes
  var q = /[?&]lang=(en|fr)/.exec(location.search); if (q) save('jma-lang', q[1]);
  paint();

  // Chapitres sur téléphone : le menu du bas et les sous-onglets
  var mob = matchMedia('(max-width:760px)'), tabs = all('[data-tab]'), nx = $('.nxt');
  function mark(l, e) { l.forEach(function (x) { var on = x === e; x.classList.toggle('on', on); on ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'); }); }
  function cur() { return $('.ch.on'); }
  function follow() {
    var c = cur(), b = c.querySelector('.sb .on'), t = b && b.nextElementSibling, i = tabs.indexOf($('[data-tab].on'));
    if (!t) t = tabs[i + 1];
    nx.parentNode.hidden = !t; d.body.classList.toggle('last', !t);
    if (t) { nx.lastChild.innerHTML = t.innerHTML; nx.onclick = function () { t.click(); }; }
  }
  function sub(b) {
    var c = b.closest('.ch'), s = b.parentNode, n = b.getAttribute('data-go');
    mark([].slice.call(s.children), b);
    [].forEach.call(c.querySelectorAll('[data-su]'), function (e) { e.classList.toggle('on', e.getAttribute('data-su') === n); });
    s.scrollLeft = b.offsetLeft - s.offsetLeft - (s.clientWidth - b.offsetWidth) / 2;
  }
  function open(id, push) {
    var c = $('[data-ch="' + id + '"]') || $('.ch'); if (!c) return;
    all('.ch').forEach(function (e) { e.classList.toggle('on', e === c); });
    mark(tabs, $('[data-tab="' + c.getAttribute('data-ch') + '"]'));
    var f = c.querySelector('[data-go]'); if (f) sub(f);
    if (push && location.hash !== '#' + id) history.pushState(null, '', '#' + id);
    follow(); scrollTo({ top: 0, behavior: 'instant' });
  }
  if (nx) {
    all('[data-go]').forEach(function (b) { b.onclick = function () { sub(b); follow(); var s = b.parentNode, y; s.style.position = 'static'; y = s.getBoundingClientRect().top + scrollY; s.style.position = ''; if (scrollY > y) scrollTo({ top: y, behavior: 'instant' }); }; });
    d.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]'), id = a && a.getAttribute('href').slice(1);
      if (a && mob.matches && $('[data-ch="' + id + '"]')) { e.preventDefault(); open(id, true); }
    });
    var sync = function () { var id = location.hash.slice(1); if (mob.matches && (!id || $('[data-ch="' + id + '"]'))) open(id || $('.ch').getAttribute('data-ch')); };
    addEventListener('popstate', sync); mob.addEventListener('change', sync);
    follow(); if (location.hash) sync();
  }

  // Feuille de marque
  var col = 0;
  function pick(i, j) {
    col = j;
    all('[data-c]').forEach(function (e) { var on = e.getAttribute('data-c') === i + '-' + j; e.className = on ? 'on' : ''; e.setAttribute('aria-pressed', on); });
    all('[data-e]').forEach(function (e) { e.hidden = e.getAttribute('data-e') !== i + '-' + j; });
    all('[data-r]').forEach(function (e) { e.className = +e.getAttribute('data-r') === i ? 'sel' : ''; });
    all('[data-sk]').forEach(function (e) { var on = +e.getAttribute('data-sk') === i; e.classList.toggle('on', on); e.setAttribute('aria-pressed', on); });
  }
  all('[data-c]').forEach(function (e) { e.onclick = function () { var p = e.getAttribute('data-c').split('-'); pick(+p[0], +p[1]); }; });
  all('[data-sk]').forEach(function (e) {
    e.onclick = function () {
      var i = +e.getAttribute('data-sk'), c = $('[data-c="' + i + '-' + col + '"]') || $('[data-c^="' + i + '-"]');
      pick(i, +c.getAttribute('data-c').split('-')[1]);
      if (mob.matches) return open('sheet', true);
      $('#sheet').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    };
  });

  // Classement des modèles
  all('[data-s]').forEach(function (e) {
    e.onclick = function () {
      var k = e.getAttribute('data-s'), up = k === 'exp' || k === 'cit', tb = e.closest('table').tBodies[0];
      [].slice.call(tb.rows).sort(function (a, b) { return (up ? b.getAttribute('data-' + k) - a.getAttribute('data-' + k) : a.getAttribute('data-' + k) - b.getAttribute('data-' + k)) || b.getAttribute('data-exp') - a.getAttribute('data-exp'); })
        .forEach(function (tr, i) { tr.cells[0].textContent = i + 1; tb.appendChild(tr); });
      all('[data-s]').forEach(function (x) { x.className = x === e ? 'on' : ''; x.closest('th').setAttribute('aria-sort', x === e ? (up ? 'descending' : 'ascending') : 'none'); });
    };
  });

  // Vidéo chargée au clic seulement
  all('[data-yt]').forEach(function (e) {
    e.onclick = function () { var f = d.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + e.getAttribute('data-yt') + '?autoplay=1'; f.title = 'Fanunit'; f.allow = 'autoplay; encrypted-media; fullscreen'; f.allowFullscreen = true; e.replaceWith(f); f.focus(); };
  });
})();
