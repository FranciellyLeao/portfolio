(() => {
  const params = new URLSearchParams(location.search);
  const index = Math.max(0, PROJECTS.findIndex(p => p.id === params.get('p')));
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const ui = {
    pt: { back: 'Todos os projetos', about: 'Sobre o projeto', images: 'O projeto em', imagesEm: 'imagens.', img: 'imagem', result: 'Resultado', process: 'Como cheguei lá', behance: 'Ver no Behance', site: 'Ver o site', next: 'Próximo projeto', close: 'Fechar' },
    en: { back: 'All projects', about: 'About the project', images: 'The project in', imagesEm: 'images.', img: 'image', result: 'Result', process: 'How I got there', behance: 'View on Behance', site: 'Visit the site', next: 'Next project', close: 'Close' }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const root = document.getElementById('case');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function render(lang) {
    const L = lang === 'pt' ? 'pt' : 'en';
    const c = project[L], t = ui[L], n = next[L];
    document.title = `${c.title} — Francielly Leão`;
    const words = c.title.split(' ').map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ');
    const N = project.gallery.length, pad = n => String(n).padStart(2, '0');
    const cards = project.gallery.map((g, i) => `<li class="c-card"><figure><div class="c-frame" data-src="img/${g}.jpg"><img src="img/${g}.jpg" alt="${esc(c.title)}, ${t.img} ${i + 1}" loading="lazy" decoding="async"></div><figcaption>${pad(i + 1)} · ${esc(c.title)}</figcaption></figure></li>`).join('');
    root.innerHTML = `
      <section class="c-hero">
        <div>
          <a class="c-back" href="index.html#trabalhos">← ${t.back}</a>
          <p class="c-kicker"><b>${String(index + 1).padStart(2, '0')}</b> · ${esc(c.kind)}${c.year ? ' · ' + esc(c.year) : ''}</p>
          <h1>${words}<span class="c-tag">${esc(c.tagline)}</span></h1>
        </div>
        <dl class="c-facts">${c.facts.map(f => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>
      </section>
      <div class="c-cover"><figure><img src="img/${project.cover}.jpg" alt="${esc(c.title)}"></figure></div>
      <section class="c-text">
        <aside><p>${t.about}</p><span>${esc(c.kind)}<br>${c.facts.map(f => esc(f[1])).join('<br>')}</span></aside>
        <div class="c-prose">
          <p class="lead reveal">${esc(c.lead)}</p>
          ${c.body.slice(0, 1).map(p => `<p class="reveal">${esc(p)}</p>`).join('')}
          <blockquote class="reveal">${esc(c.quote)}</blockquote>
          ${c.body.slice(1).map(p => `<p class="reveal">${esc(p)}</p>`).join('')}
          ${c.process ? `<div class="proc reveal"><small>${t.process}</small>${c.process.map(p => `<p>${esc(p)}</p>`).join('')}</div>` : ''}
          <div class="res reveal"><small>${t.result}</small>${esc(c.result)}</div>
        </div>
      </section>
      <section class="c-gal" style="height:${Math.round(100 + N * 85)}svh" aria-label="${t.images} ${t.imagesEm}">
        <div class="c-pin">
          <div class="c-intro"><p>${esc(c.kind)}</p><h2>${t.images} <em>${t.imagesEm}</em></h2><div class="c-count" aria-hidden="true"><b class="c-now">01</b> / ${pad(N)} <span class="c-bar"><span></span></span></div>${project.behance ? `<a class="c-be" href="${project.behance}" target="_blank" rel="noopener">${t.behance} ↗</a>` : project.site ? `<a class="c-be" href="${project.site}" target="_blank" rel="noopener">${t.site} ↗</a>` : ''}</div>
          <ol class="c-track">${cards}</ol>
        </div>
      </section>
      <a class="c-next" href="projeto.html?p=${next.id}"><small>${t.next}</small><b>${esc(n.title)} <i>→</i></b><img src="img/${next.cover}.jpg" alt=""></a>
      <div class="c-lb" id="lb" role="dialog" aria-modal="true" aria-label="${esc(c.title)}"><button type="button" aria-label="${t.close}">✕</button><img alt=""></div>`;
    wire();
  }

  function wire() {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible', 'in'); io.unobserve(e.target); } }), { threshold: .15 });
    root.querySelectorAll('.reveal').forEach(el => io.observe(el));
    const lb = root.querySelector('#lb'), lbImg = lb.querySelector('img');
    root.querySelectorAll('.c-frame').forEach(f => f.addEventListener('click', () => { lbImg.src = f.dataset.src; lb.classList.add('on'); lb.querySelector('button').focus(); }));
    const close = () => lb.classList.remove('on');
    lb.addEventListener('click', close);
    addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    frame();
  }

  const clamp = v => Math.max(0, Math.min(1, v));
  function frame() {
    const vh = innerHeight;
    const cover = root.querySelector('.c-cover figure');
    if (cover && !reduce) {
      const r = cover.getBoundingClientRect(), p = clamp(1 - (r.top - vh * .1) / (vh * .7));
      cover.style.setProperty('--ci', `${7 * (1 - p)}%`);
      cover.style.setProperty('--cs', String(1.18 - .18 * p));
    }
    const gal = root.querySelector('.c-gal');
    if (gal) {
      const gr = gal.getBoundingClientRect();
      if (gr.bottom > 0 && gr.top < vh) {
        const vw = innerWidth, track = gal.querySelector('.c-track'), cards = [...gal.querySelectorAll('.c-card')];
        const k = clamp((-gr.top / Math.max(1, gr.height - vh) - .04) / .92);
        const travel = Math.max(0, track.offsetLeft + track.scrollWidth - vw * .94);
        track.style.transform = `translate3d(${-k * travel}px,0,0)`;
        const FOCUS = vw < 768 ? .5 : .62;
        const rects = cards.map(c => c.getBoundingClientRect());
        let nearest = 0, best = Infinity;
        rects.forEach((r, i) => {
          const off = (r.left + r.width / 2 - vw * FOCUS) / vw, a = clamp(Math.abs(off) * 1.6);
          cards[i].style.opacity = String(1 - a * .55);
          cards[i].style.transform = `scale(${1 - a * .07})`;
          cards[i].querySelector('img').style.transform = `translate3d(${off * -60}px,0,0) scale(1.15)`;
          if (Math.abs(off) < best) { best = Math.abs(off); nearest = i; }
        });
        gal.querySelector('.c-bar span').style.transform = `scaleX(${k})`;
        const now = gal.querySelector('.c-now'), txt = String(nearest + 1).padStart(2, '0');
        if (now.textContent !== txt) now.textContent = txt;
      }
    }
  }
  const lenis = (!reduce && window.Lenis) ? new Lenis({ lerp: .09, smoothWheel: true, wheelMultiplier: .9 }) : null;
  const loop = time => { lenis?.raf(time); frame(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  addEventListener('resize', frame);

  const current = () => document.querySelector('.language-switcher [aria-pressed="true"]')?.dataset.lang || 'pt';
  render(current());
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setTimeout(() => render(current()), 0)));
})();
