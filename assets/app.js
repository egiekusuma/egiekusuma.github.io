(function () {
  var root = document.documentElement, RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var lang = root.getAttribute('lang'), curScene = 'hero';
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

  /* ---------- tampilan ringkas ---------- */
  var cmpBtn = $('#cmpBtn');
  function isCmp() { return root.classList.contains('compact'); }
  function cmpLabel() { cmpBtn.textContent = isCmp() ? T[lang].n_full : T[lang].n_cmp; cmpBtn.setAttribute('aria-pressed', isCmp()); }
  cmpBtn.addEventListener('click', function () {
    root.classList.toggle('compact'); try { localStorage.setItem('compact', isCmp() ? '1' : '0'); } catch (e) {}
    cmpLabel(); scrollTo(0, 0); links.classList.remove('open'); burger.setAttribute('aria-expanded', false);
  });

  /* ---------- bahasa ---------- */
  function applyLang(l, save) {
    lang = l; root.setAttribute('lang', l);
    $$('[data-i]').forEach(function (el) { var v = T[l][el.getAttribute('data-i')]; if (v != null) el.textContent = v; });
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l); });
    $$('[data-cv]').forEach(function (a) { a.setAttribute('href', 'cv/CV_Egi_Rahmadi_Kusuma_' + l.toUpperCase() + '.pdf'); });
    var wa = $('#waBtn'); wa.href = 'https://wa.me/' + CFG.wa + '?text=' + encodeURIComponent(l === 'id' ? 'Halo Egi, saya melihat website CV Anda.' : 'Hi Egi, I saw your CV website.');
    var li = $('#liBtn'); if (CFG.linkedin) { li.href = CFG.linkedin; li.hidden = false; } else li.hidden = true;
    document.title = 'Egi Rahmadi Kusuma | AI Engineer & Vibe Coding Specialist';
    renderCases(); renderJobs(); renderStack(); renderFit();
    $('#sumTxt').textContent = D.summary[l]; cmpLabel();
    if (typeof setScene === 'function') setScene(curScene);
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

  
  /* ---------- panggung visual ---------- */
  var stage = $('#stage'), cap = $('#cap'), capKeys = { hero: 'cap_hero', ai: 'cap_ai', cap: 'cap_cap', imp: 'cap_imp', exp: 'cap_exp', stack: 'cap_stack', fit: 'cap_fit', edu: 'cap_edu', con: 'cap_con' };
  function setScene(s) { curScene = s; stage.setAttribute('data-scene', s); cap.textContent = T[lang][capKeys[s]]; }
  var sco = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) setScene(e.target.getAttribute('data-scene')); }); }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[data-scene]').forEach(function (s) { sco.observe(s); });

  /* ---------- efek cursor: grid titik "gravitasi" (CFG.fx = 'grid' | 'net') ---------- */
  var cv = $('#fx'), cg = $('#cglow'), fx = cv.getContext('2d'), W, H, P = [], G = [], m = { x: -999, y: -999, on: false, sp: 0 }, gl = { x: 0, y: 0 }, mode = CFG.fx || 'grid', cA = '#6aa5ff', cB = '#a77bff', cI = '#fff', cT = 0;
  function fit() {
    var D = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; fx.setTransform(D, 0, 0, D, 0, 0);
    var i, j, n;
    if (mode === 'grid') { var s = W < 700 ? 28 : 34, cols = Math.ceil(W / s) + 1, rows = Math.ceil(H / s) + 1; G = [];
      for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) G.push({ hx: i * s, hy: j * s, x: i * s, y: j * s, vx: 0, vy: 0 }); }
    else { n = Math.min(W < 700 ? 40 : 110, Math.floor(W * H / 13000)); P = [];
      for (i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.5 + .6 }); }
  }
  function colors() { var cs = getComputedStyle(root); cA = cs.getPropertyValue('--a').trim() || cA; cB = cs.getPropertyValue('--b').trim() || cB; cI = cs.getPropertyValue('--ink').trim() || cI; }
  var sv = 0, lastY = scrollY, rip = [], mob = matchMedia('(max-width: 980px)'), col = $('.col');
  function drawGrid() {
    var sm = W < 700, R = (sm ? 190 : 300) + Math.min(m.sp, 60) * (sm ? 1.5 : 2.2), light = root.getAttribute('data-theme') === 'light', base = light ? .13 : .16, i, p, k2, w;
    for (i = 0; i < G.length; i++) {
      p = G[i]; var dx = p.x - m.x, dy = p.y - m.y, d = Math.sqrt(dx * dx + dy * dy), near = 0;
      if (m.on && d < R) { near = 1 - d / R; var f = near * near * (sm ? 5.5 : 7); if (d > .5) { p.vx += dx / d * f * .35; p.vy += dy / d * f * .35; } }
      /* riak dari klik / ketukan */
      for (k2 = 0; k2 < rip.length; k2++) { var r = rip[k2], rd = Math.abs(Math.sqrt((p.hx - r.x) * (p.hx - r.x) + (p.hy - r.y) * (p.hy - r.y)) - r.r);
        if (rd < 46) { var rf = (1 - rd / 46) * r.a * 2.2, ex = p.hx - r.x, ey = p.hy - r.y, ed = Math.sqrt(ex * ex + ey * ey) || 1; p.vx += ex / ed * rf; p.vy += ey / ed * rf; near = Math.max(near, (1 - rd / 46) * r.a); } }
      /* tarikan saat scroll: titik ikut tertarik searah scroll, paling kuat di tengah layar */
      if (sv > .3 || sv < -.3) { w = .35 + .65 * Math.sin(Math.PI * Math.min(1, Math.max(0, p.hx / W))); p.vy -= sv * .22 * w; p.vx += sv * .05 * w * (p.hx / W - .5); }
      p.vx += (p.hx - p.x) * .07; p.vy += (p.hy - p.y) * .07; p.vx *= .8; p.vy *= .8; p.x += p.vx; p.y += p.vy;
      var disp = Math.min(1, (Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy)) / 14), k = Math.max(near, disp * .8);
      fx.globalAlpha = base + k * .8; fx.fillStyle = k > .08 ? ((p.hx + p.hy) / (W + H) > .5 ? cB : cA) : cI;
      if (disp > .35 && Math.abs(sv) > 4) { fx.strokeStyle = fx.fillStyle; fx.lineWidth = 1 + k; fx.beginPath(); fx.moveTo(p.hx, p.hy); fx.lineTo(p.x, p.y); fx.globalAlpha = (base + k * .5) * .6; fx.stroke(); fx.globalAlpha = base + k * .8; }
      fx.beginPath(); fx.arc(p.x, p.y, 1 + k * 2.1, 0, 6.283); fx.fill();
    }
    for (k2 = rip.length - 1; k2 >= 0; k2--) { rip[k2].r += 11; rip[k2].a *= .965; if (rip[k2].a < .04) rip.splice(k2, 1); }
    fx.globalAlpha = 1;
  }
  /* kain: konten ikut melengkung tipis saat di-scroll (terutama di HP) */
  function warp() {
    var dy = scrollY - lastY; lastY = scrollY; sv += (Math.max(-90, Math.min(90, dy)) - sv) * .18;
    if (!col) return;
    var a = mob.matches ? .05 : .018, k = Math.max(-2.6, Math.min(2.6, sv * a));
    if (Math.abs(k) < .02) { if (col.style.transform) { col.style.transform = ''; col.style.transition = 'transform .25s'; } return; }
    col.style.transition = 'none';
    col.style.transformOrigin = '50% ' + (scrollY + innerHeight / 2) + 'px';
    col.style.transform = 'skewY(' + (k * .8).toFixed(3) + 'deg) scaleY(' + (1 + Math.abs(k) * .004).toFixed(4) + ')';
  }
  function drawNet() {
    for (var i = 0; i < P.length; i++) {
      var p = P[i], dx = m.x - p.x, dy = m.y - p.y, d = Math.sqrt(dx * dx + dy * dy);
      if (m.on && d < 260 && d > 1) { var f = (1 - d / 260) * .06; p.vx += dx / d * f; p.vy += dy / d * f; }
      p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      fx.globalAlpha = m.on && d < 220 ? .85 : .38; fx.fillStyle = cA; fx.beginPath(); fx.arc(p.x, p.y, p.r, 0, 6.283); fx.fill();
      if (m.on && d < 170) { fx.globalAlpha = (1 - d / 170) * .5; fx.strokeStyle = cB; fx.lineWidth = .8; fx.beginPath(); fx.moveTo(m.x, m.y); fx.lineTo(p.x, p.y); fx.stroke(); }
      for (var j = i + 1; j < P.length; j++) { var q = P[j], ex = p.x - q.x, ey = p.y - q.y, e2 = ex * ex + ey * ey; if (e2 < 8100) { fx.globalAlpha = (1 - e2 / 8100) * .16; fx.strokeStyle = cA; fx.lineWidth = .6; fx.beginPath(); fx.moveTo(p.x, p.y); fx.lineTo(q.x, q.y); fx.stroke(); } }
    }
    fx.globalAlpha = 1;
  }
  function frame(t) {
    if (t - cT > 400) { colors(); cT = t; }
    if (isCmp()) { if (!m.off) { fx.clearRect(0, 0, W, H); if (col) col.style.transform = ''; m.off = 1; } requestAnimationFrame(frame); return; } m.off = 0;
    m.sp *= .92; warp();
    fx.clearRect(0, 0, W, H); if (mode === 'grid') drawGrid(); else drawNet();
    gl.x += (m.x - gl.x) * .1; gl.y += (m.y - gl.y) * .1; cg.style.transform = 'translate(' + gl.x + 'px,' + gl.y + 'px)';
    requestAnimationFrame(frame);
  }
  colors(); fit(); addEventListener('resize', fit);
  if (!RM) {
    addEventListener('pointermove', function (e) { m.sp = Math.min(90, m.sp + Math.hypot(e.clientX - m.x, e.clientY - m.y) * .08); m.x = e.clientX; m.y = e.clientY; m.on = true; document.body.classList.add('live'); });
    document.addEventListener('pointerleave', function () { m.on = false; document.body.classList.remove('live'); });
    addEventListener('pointerdown', function (e) { m.x = e.clientX; m.y = e.clientY; m.on = true; rip.push({ x: e.clientX, y: e.clientY, r: 10, a: 1 }); if (rip.length > 4) rip.shift(); });
    addEventListener('pointerup', function (e) { if (e.pointerType === 'touch') setTimeout(function () { m.on = false; document.body.classList.remove('live'); }, 450); });
    requestAnimationFrame(frame);
  } else if (mode === 'grid') drawGrid();

  /* ---------- mobile: pindahkan visual ke tiap section ---------- */
  var mq = matchMedia('(max-width: 980px)'), vis = $('.vis');
  function placeScenes() {
    $$('.scene').forEach(function (sc) {
      var key = sc.getAttribute('data-s');
      if (mq.matches) {
        var sec = $('main section[data-scene="' + key + '"]'); if (!sec) return;
        var box = $('.m-vis', sec);
        if (!box) { box = document.createElement('div'); box.className = 'm-vis';
          var anchor = key === 'hero' ? $('.stats', sec) : key === 'con' ? $('.cta', sec) : $('.sec-h', sec);
          if (key === 'hero' || key === 'con') sec.insertBefore(box, anchor); else anchor.parentNode.insertBefore(box, anchor.nextSibling); }
        box.appendChild(sc);
      } else vis.appendChild(sc);
    });
  }
  placeScenes(); (mq.addEventListener ? mq.addEventListener('change', placeScenes) : mq.addListener(placeScenes));

  /* bar CTA bawah (mobile) */
  var mbar = $('#mbar'), conSec = $('#contact');
  function barState() { if (!mbar) return; var c = conSec.getBoundingClientRect().top; mbar.classList.toggle('show', scrollY > 420 && c > innerHeight * .7); }
  addEventListener('scroll', barState, { passive: true }); barState();

  applyLang(lang, false); startTerm(); setScene('hero');
})();
