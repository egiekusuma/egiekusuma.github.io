(function () {
  var root = document.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var lang = root.getAttribute('lang');
  var tick = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>';

  /* ---------- render konten dinamis ---------- */
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function mark(s) { return esc(s).replace(/(hingga 50%|up to 50%)/, '<mark>$1</mark>'); }

  function renderCases() {
    $('#cases').innerHTML = D.impact.map(function (c) {
      return '<article class="card case rv on"><div class="n">' + c.n + '</div>' +
        '<div><h3>' + esc(c.t[lang]) + '</h3><ul class="tags">' + c.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>' +
        '<div class="flow"><div><small>' + T[lang].i_prob + '</small><p>' + esc(c.p[lang]) + '</p></div>' +
        '<div><small>' + T[lang].i_build + '</small><p>' + esc(c.b[lang]) + '</p></div>' +
        '<div><small>' + T[lang].i_res + '</small><p>' + esc(c.r[lang]) + '</p></div></div></article>';
    }).join('');
  }
  function renderJobs() {
    var open = $$('.job.open').map(function (j) { return j.dataset.k; });
    $('#tl').innerHTML = D.jobs.map(function (j, i) {
      var isOpen = open.length ? open.indexOf(String(i)) > -1 : i === 0;
      return '<article class="card job rv on' + (j.now ? ' now' : '') + (isOpen ? ' open' : '') + '" data-k="' + i + '">' +
        '<button aria-expanded="' + isOpen + '"><div class="hd"><h3>' + esc(j.role[lang]) + (j.now ? '<span class="pill">' + T[lang].e_now + '</span>' : '') + '</h3>' +
        '<div class="co">' + esc(j.co) + '</div><time>' + esc(j.per[lang]) + '</time></div>' +
        '<span class="chev"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span></button>' +
        '<div class="body"><div><div class="in">' + (j.lead ? '<p class="lead2">' + esc(j.lead[lang]) + '</p>' : '') +
        '<ul>' + j.b[lang].map(function (b) { return '<li>' + mark(b) + '</li>'; }).join('') + '</ul></div></div></div></article>';
    }).join('');
  }
  function renderStack() {
    $('#stackBox').innerHTML = D.skills.map(function (s) {
      return '<article class="card rv on"><h3>' + T[lang][s.k] + '</h3><ul class="tags">' + s.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul></article>';
    }).join('');
  }
  function renderFit() {
    $('#fitBox').innerHTML = D.fit.map(function (f) {
      return '<article class="card rv on"><span class="tick">' + tick + '</span><div><h3>' + esc(f.t[lang]) + '</h3><p>' + esc(f.e[lang]) + '</p></div></article>';
    }).join('');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.job > button');
    if (!b) return;
    var j = b.parentNode, o = j.classList.toggle('open'); b.setAttribute('aria-expanded', o);
  });

  /* ---------- bahasa ---------- */
  function applyLang(l, save) {
    lang = l; root.setAttribute('lang', l);
    $$('[data-i]').forEach(function (el) { var v = T[l][el.getAttribute('data-i')]; if (v != null) el.textContent = v; });
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l); });
    $$('[data-cv]').forEach(function (a) { a.setAttribute('href', 'cv/CV_Egi_Rahmadi_Kusuma_' + l.toUpperCase() + '.pdf'); });
    var wa = $('#waBtn'); wa.href = 'https://wa.me/' + CFG.wa + '?text=' + encodeURIComponent(l === 'id' ? 'Halo Egi, saya melihat website CV Anda.' : 'Hi Egi, I saw your CV website.');
    var li = $('#liBtn'); if (CFG.linkedin) { li.href = CFG.linkedin; li.hidden = false; } else li.hidden = true;
    document.title = 'Egi Rahmadi Kusuma | Head of Engineer';
    renderCases(); renderJobs(); renderStack(); renderFit();
    if (save) { try { localStorage.setItem('lang', l); } catch (e) {} startTerm(); }
  }
  $$('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { applyLang(b.dataset.lang, true); }); });

  /* ---------- tema ---------- */
  $('#themeBtn').addEventListener('click', function () {
    var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', t);
    $('meta[name=theme-color]').content = t === 'dark' ? '#07080d' : '#f6f7fb';
    try { localStorage.setItem('theme', t); } catch (e) {}
  });

  /* ---------- menu mobile ---------- */
  var burger = $('#burger'), links = $('#links');
  burger.addEventListener('click', function () { var o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  links.addEventListener('click', function (e) { if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

  /* ---------- terminal ---------- */
  var termTimer = 0;
  function startTerm() {
    clearTimeout(termTimer);
    var el = $('#termBody'), t = T[lang];
    var lines = [
      ['<span class="pr">❯</span> <span class="hl">claude</span> "', 0, esc(t.t_l1)],
      ['<span class="ok">✓</span> ' + esc(t.t_l2), 1],
      ['<span class="ok">✓</span> ' + esc(t.t_l3), 1],
      ['<span class="ok">✓</span> ' + esc(t.t_l4), 1],
      ['<span class="dim">──────────────────────────</span>', 1],
      ['<span class="ok">●</span> ' + esc(t.t_l5), 1]
    ];
    if (RM) { el.innerHTML = lines.map(function (l) { return l[0] + (l[2] ? l[2] + '"' : ''); }).join('\n'); return; }
    var out = [], li = 0;
    function typeLine() {
      if (li >= lines.length) { el.innerHTML = out.join('\n') + '\n<span class="caret"></span>'; termTimer = setTimeout(startTerm, 6000); return; }
      var L = lines[li];
      if (L[1] === 0) {            // baris perintah: ketik per karakter
        var head = L[0], txt = L[2], i = 0;
        (function step() {
          el.innerHTML = out.join('\n') + (out.length ? '\n' : '') + head + txt.slice(0, i) + '"<span class="caret"></span>';
          if (i++ < txt.length) termTimer = setTimeout(step, 28);
          else { out.push(head + txt + '"'); li++; termTimer = setTimeout(typeLine, 500); }
        })();
      } else { out.push(L[0]); el.innerHTML = out.join('\n') + '\n<span class="caret"></span>'; li++; termTimer = setTimeout(typeLine, 520); }
    }
    el.innerHTML = '<span class="caret"></span>'; termTimer = setTimeout(typeLine, 500);
  }

  /* ---------- count-up ---------- */
  function countUp(el) {
    var to = +el.dataset.count, pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    if (RM) { el.textContent = pre + to + suf; return; }
    var t0 = performance.now(), d = 1400;
    (function f(t) { var p = Math.min((t - t0) / d, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = pre + Math.round(to * e) + suf; if (p < 1) requestAnimationFrame(f); })(t0);
  }

  /* ---------- reveal + scrollspy + progress ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); $$('[data-count]', e.target).forEach(countUp); io.unobserve(e.target); } });
  }, { threshold: .12 });
  $$('.rv:not(.on)').forEach(function (el) { io.observe(el); });

  var secs = $$('main section[id]'), navA = $$('.links a');
  var so = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) navA.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(function (s) { so.observe(s); });

  var nav = $('#nav'), prog = $('#prog');
  function onScroll() {
    var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('stuck', y > 8); prog.style.width = (h > 0 ? y / h * 100 : 0) + '%';
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* efek cahaya kartu */
  document.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest('.card'); if (!c) return;
    var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  applyLang(lang, false); startTerm();
})();
