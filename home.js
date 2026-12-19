(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = v => Math.max(0, Math.min(1, v));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const SERV_ICONS = [
    '<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/>',
    '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="m21 17-5-5-9 7"/>',
    '<path d="M7 3h10l2 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8z"/><path d="M5 8h14"/>',
    '<path d="M4 4h12l4 4v12H4z"/><path d="M8 10h8M8 14h8M8 18h5"/>',
    '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8 7.5 11 16M16 7.5 13 16M8.5 6h7"/>'
  ];
  const JOBS = {
    pt: [['BioSyn Saúde Animal', 'Designer', 'jan 2025 – hoje', 'Marca, embalagem, Hub BioSyn e gestor de demandas.'], ['key4fit', 'Analista de Marketing', 'dez 2025 – hoje', 'Branding e campanhas.'], ['Tempo Brasil', 'Diretora de Arte Pleno', 'nov 2024 – out 2025', 'Marca turística de Florianópolis e rebranding da EMASA.'], ['Ley Franchising', 'Designer', '2023 – 2024', 'Aplicação da marca LypeDepyl na rede e treinamento comercial.'], ['Sūrya Estúdio', 'Fundadora e Diretora de Criação', 'set 2022 – out 2024', 'Marcas, sites e institucional, como About Skin e Gabbia.']],
    en: [['BioSyn Animal Health', 'Designer', 'Jan 2025 – now', 'Brand, packaging, BioSyn Hub and demand manager.'], ['key4fit', 'Marketing Analyst', 'Dec 2025 – now', 'Branding and campaigns.'], ['Tempo Brasil', 'Mid-level Art Director', 'Nov 2024 – Oct 2025', 'Florianópolis tourism brand and EMASA rebranding.'], ['Ley Franchising', 'Designer', '2023 – 2024', 'LypeDepyl brand rollout and sales training deck.'], ['Sūrya Estúdio', 'Founder and Creative Director', 'Sep 2022 – Oct 2024', 'Brands, websites and institutional work, like About Skin and Gabbia.']],
    es: [['BioSyn Salud Animal', 'Diseñadora', 'ene 2025 – hoy', 'Marca, packaging, Hub BioSyn y gestor de demandas.'], ['key4fit', 'Analista de Marketing', 'dic 2025 – hoy', 'Branding y campañas.'], ['Tempo Brasil', 'Directora de Arte', 'nov 2024 – oct 2025', 'Marca turística de Florianópolis y rebranding de EMASA.'], ['Ley Franchising', 'Diseñadora', '2023 – 2024', 'Aplicación de la marca LypeDepyl en la red y capacitación comercial.'], ['Sūrya Estúdio', 'Fundadora y Directora Creativa', 'sep 2022 – oct 2024', 'Marcas, sitios e institucional, como About Skin y Gabbia.']]
  };

  /* ---------- idioma ---------- */
  const getLang = () => {
    const q = new URLSearchParams(location.search).get('lang');
    if (T[q]) return q;
    try { const s = localStorage.getItem('portfolio-language'); if (T[s]) return s; } catch (e) {}
    const n = (navigator.language || 'pt').toLowerCase();
    return n.startsWith('pt') ? 'pt' : n.startsWith('es') ? 'es' : 'en';
  };
  let lang = getLang();

  function splitWords(el) {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(ch => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(part); return; }
            const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = part; frag.append(s);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1) walk(ch);
      });
    };
    walk(el);
  }

  function apply(l) {
    lang = T[l] ? l : 'pt';
    const t = T[lang];
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    document.title = t.title;
    $$('[data-t]').forEach(el => { if (t[el.dataset.t] != null) el.innerHTML = t[el.dataset.t]; });
    $$('.blur-in').forEach(el => { splitWords(el); });
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    try { localStorage.setItem('portfolio-language', lang); } catch (e) {}
    build();
    observe();
  }

  /* ---------- conteúdo gerado ---------- */
  function build() {
    const t = T[lang], L = lang === 'pt' ? 'pt' : 'en';
    $('#serv').innerHTML = [1, 2, 3, 4, 5, 6].map((n, i) => `<div class="glass up" style="--d:${i % 3}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SERV_ICONS[i]}</svg><h3>${t['v' + n]}</h3><p>${t['v' + n + 'p']}</p></div>`).join('');
    $('#works').innerHTML = PROJECTS.map((p, i) => {
      const c = p[L];
      return `<article class="glass work" style="top:${96 + i * 14}px"><div class="g"><div><div class="ic"><img src="img/${p.cover}.jpg" alt="" loading="lazy"></div><h3>${esc(c.title)}</h3><p class="lead">${esc(c.tagline)}</p><p class="txt">${esc(c.lead)}</p><div class="m">${c.facts.map(f => `<div><span>${esc(f[0])}</span><b>${esc(f[1])}</b></div>`).join('')}</div><a class="btn" href="projeto.html?p=${p.id}">${t.seeCase} ${esc(c.title.split(' ')[0])} ↗</a></div><a class="pic" href="projeto.html?p=${p.id}" tabindex="-1"><img src="img/${p.gallery[0] === p.cover && p.gallery[1] ? p.gallery[1] : p.cover}.jpg" alt="${esc(c.title)}" loading="lazy"></a></div></article>`;
    }).join('');
    $('#jobs').innerHTML = JOBS[lang].map(j => `<li><b>${esc(j[0])} · ${esc(j[1])}</b><span>${esc(j[2])}</span><em>${esc(j[3])}</em></li>`).join('');
    $('#faq').innerHTML = [1, 2, 3, 4, 5, 6].map(n => `<details><summary>${t['q' + n]}<i aria-hidden="true">+</i></summary><p>${t['a' + n]}</p></details>`).join('');
    const s2 = $('.stats [data-n="10.7"]'); if (s2) s2.dataset.s = lang === 'pt' ? ' mil' : lang === 'es' ? ' mil' : 'k';
    if (!$('#cols').children.length) {
      const pool = ['flo1', 'abs1', 'ema1', 'kar1', 'lyp1', 'emb1', 'car6', 'ges1', 'flo5', 'abs3', 'mat1', 'ley1', 'lyp3', 'ema2', 'emb2', 'car4', 'kar2', 'lyp6', 'abs2', 'mat2', 'ges4', 'ema3', 'car5', 'emb3', 'flo3', 'abs4', 'lyp4', 'mat3', 'ley2', 'ges2'];
      $('#cols').innerHTML = [0, 1, 2, 3, 4].map(c => `<div class="col" data-sp="${[0.35, -0.2, 0.5, -0.1, 0.3][c]}">${pool.filter((_, i) => i % 5 === c).concat(pool.filter((_, i) => i % 5 === (c + 2) % 5).slice(0, 2)).map(k => `<img src="img/${k}.jpg" alt="" loading="lazy">`).join('')}</div>`).join('');
      $('#icons').innerHTML = PROJECTS.map(p => `<a href="projeto.html?p=${p.id}" aria-label="${esc(p.pt.title)}"><img src="img/${p.cover}.jpg" alt=""></a>`).join('');
    }
  }

  /* ---------- entradas ---------- */
  let io;
  function observe() {
    io?.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); count(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.blur-in, .up').forEach(el => { if (reduce) { el.classList.add('in'); count(el); } else if (el.closest('.hero')) { requestAnimationFrame(() => el.classList.add('in')); } else io.observe(el); });
    $$('.glass').forEach(g => g.addEventListener('pointermove', e => { const r = g.getBoundingClientRect(); g.style.setProperty('--mx', `${e.clientX - r.left}px`); g.style.setProperty('--my', `${e.clientY - r.top}px`); }));
  }
  function count(el) {
    const b = el.querySelector?.('[data-n]'); if (!b || b.dataset.done) return; b.dataset.done = 1;
    const n = +b.dataset.n, d = n % 1 ? 1 : 0, t0 = performance.now();
    const f = t => { const k = reduce ? 1 : Math.min(1, (t - t0) / 1600), v = n * (1 - (1 - k) ** 3); b.textContent = (lang === 'pt' || lang === 'es' ? v.toFixed(d).replace('.', ',') : v.toFixed(d)) + (b.dataset.s || ''); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }

  /* ---------- estrelas ---------- */
  const cv = $('#stars'), cx = cv.getContext('2d');
  let stars = [];
  function sizeStars() {
    const r = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
    cv.width = w * r; cv.height = h * r; cx.setTransform(r, 0, 0, r, 0, 0);
    stars = Array.from({ length: Math.round(w * h / 5200) }, () => ({ x: Math.random() * w, y: Math.random() * h * .75, s: Math.random() * 1.2 + .2, p: Math.random() * 6.28, v: .4 + Math.random() * 1.4 }));
  }
  function drawStars(t) {
    cx.clearRect(0, 0, cv.clientWidth, cv.clientHeight);
    for (const s of stars) { cx.globalAlpha = .25 + .55 * (reduce ? .6 : (Math.sin(t / 1000 * s.v + s.p) + 1) / 2); cx.fillStyle = '#fff'; cx.fillRect(s.x, s.y, s.s, s.s); }
  }

  /* ---------- rolagem ---------- */
  function frame(t) {
    const vh = innerHeight, y = scrollY;
    if (y < vh * 1.4) drawStars(t);
    if (!reduce) {
      const p = clamp(y / (vh * .9));
      $('#planet').style.setProperty('--pt', `${62 - p * 22}%`);
      $('#planet').style.setProperty('--ps', String(1 + p * .12));
      const hi = $('#heroIn'); hi.style.transform = `translateY(${-p * 80}px) scale(${1 - p * .06})`; hi.style.opacity = String(1 - p * 1.1);
      const cols = $('#cols'), r = cols.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) { const k = (vh - r.top) / (vh + r.height); $$('.col').forEach(c => { c.style.transform = `translateY(${(k - .5) * -2 * c.dataset.sp * 600}px)`; }); }
      const works = $$('.work');
      if (innerWidth > 860) works.forEach((w, i) => { const nx = works[i + 1]; let s = 1; if (nx) { const d = clamp(1 - (nx.getBoundingClientRect().top - 96) / vh); s = 1 - d * .06; } w.style.transform = `scale(${s})`; w.style.filter = s < 1 ? `brightness(${1 - (1 - s) * 6})` : ''; });
    }
  }
  const lenis = (!reduce && window.Lenis) ? new Lenis({ lerp: .085, smoothWheel: true }) : null;
  if (lenis) $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -80 }); $('#nav').classList.remove('open'); $('.menu').setAttribute('aria-expanded', 'false'); } }));
  const loop = t => { lenis?.raf(t); frame(t); requestAnimationFrame(loop); };

  /* ---------- menu e idioma ---------- */
  $('.menu').addEventListener('click', () => { const o = $('#nav').classList.toggle('open'); $('.menu').setAttribute('aria-expanded', String(o)); });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { $('#nav').classList.remove('open'); $('.menu').setAttribute('aria-expanded', 'false'); }));
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => { apply(b.dataset.lang); const u = new URL(location.href); u.searchParams.set('lang', lang); history.replaceState({}, '', u); }));

  addEventListener('resize', sizeStars);
  sizeStars();
  apply(lang);
  requestAnimationFrame(loop);
})();
