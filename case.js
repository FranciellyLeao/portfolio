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

  // Antes e depois do caminho do pedido, em SVG parado.
  function flow(f) {
    const box = (x, y, w, txt, cls) => `<g class="${cls}"><rect x="${x}" y="${y}" width="${w}" height="54" rx="14"/><text x="${x + w / 2}" y="${y + 35}" text-anchor="middle">${esc(txt)}</text></g>`;
    const ys = [18, 114, 210, 306], ps = [62, 189, 316], ms = [50, 162, 274];
    const curve = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}"/>`;
    const before = `<svg viewBox="0 0 520 378" role="img" aria-label="${esc(f.before)}: ${esc(f.beforeNote)}"><g class="f-mess">${ys.map(y => ps.map(p => curve(152, y + 27, 424, p)).join('')).join('')}</g>${ys.map((y, i) => box(2, y, 150, f.from[i], 'f-in')).join('')}${ps.map(p => `<g class="f-who"><circle cx="458" cy="${p}" r="34"/><text x="458" y="${p + 10}" text-anchor="middle">?</text></g>`).join('')}</svg>`;
    const after = `<svg viewBox="0 0 520 378" role="img" aria-label="${esc(f.after)}: ${esc(f.afterNote)}"><g class="f-clean">${ms.map(y => curve(136, y + 27, 194, 189) + curve(326, 189, 372, y + 27)).join('')}</g>${ms.map((y, i) => box(2, y, 134, f.into[i], 'f-in')).join('')}<g class="f-hub"><rect x="194" y="123" width="132" height="132" rx="28"/><text x="260" y="197" text-anchor="middle">${esc(f.hub)}</text></g>${ms.map((y, i) => box(372, y, 146, f.out[i], 'f-out')).join('')}</svg>`;
    return `
      <section class="s-wrap s-flow">
        <p class="s-label">${esc(f.label)}</p>
        <div><figure><h3>${esc(f.before)}</h3>${before}<figcaption>${esc(f.beforeNote)}</figcaption></figure><figure class="ok"><h3>${esc(f.after)}</h3>${after}<figcaption>${esc(f.afterNote)}</figcaption></figure></div>
      </section>`;
  }

  // Case de produto completo: cada tipo de informação com o seu próprio bloco.
  function full(c, t) {
    const f = c.full, shot = (img, cap) => `<figure class="g-shot"><button type="button" class="c-frame" data-src="img/${img}.jpg" aria-label="${esc(cap)}"><img src="img/${img}.jpg" alt="${esc(cap)}"></button><figcaption>${esc(cap)}</figcaption></figure>`;
    const label = x => `<p class="s-label">${esc(x)}</p>`;
    const v = project.video, wait = !v && window.CASE_PREVIEW;
    const video = v || wait ? `
      <section class="s-wrap g-video"><div class="g-head">${label(f.video.label)}<h2>${esc(f.video.title)}</h2></div>
        ${v ? `<video controls playsinline preload="metadata" src="${v.src}"${v.poster ? ` poster="${v.poster}"` : ''} aria-label="${esc(f.video.label)}"></video><p class="g-note">${esc(f.video.note)}</p>` : `<div class="g-wait"><i aria-hidden="true"></i><p>${esc(f.video.wait)}</p></div>`}
      </section>` : '';
    return `
      <section class="s-wrap g-open"><h2>${f.open.text}</h2>
        <dl>${f.open.who.map(w => `<div><dt>${esc(w[0])}</dt><dd>${esc(w[1])}</dd></div>`).join('')}</dl></section>
      ${video}
      ${flow(f.flow)}
      <section class="s-wrap g-survey">
        <div class="g-ask">${label(f.survey.label)}<h2 class="s-title">${f.survey.title}</h2><p>${esc(f.survey.sub)}</p></div>
        <ul>${f.survey.rows.map(r => `<li class="${r[1] ? '' : 'zero'}"><span>${esc(r[0])}</span><span class="dots" aria-hidden="true">${[0, 1, 2, 3].map(i => `<i class="${i < r[1] ? 'on' : ''}"></i>`).join('')}</span><b>${r[1]} ${esc(f.survey.of)}</b></li>`).join('')}</ul>
        <blockquote><b>${esc(f.survey.tale[0])}</b><p>${esc(f.survey.tale[1])}</p></blockquote>
      </section>
      <section class="g-rule"><div>${label(f.rule.label)}<h2>${esc(f.rule.title)}</h2><p>${esc(f.rule.text)}</p><ul>${f.rule.views.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>${shot('ges4', f.rule.cap)}</section>
      <section class="s-wrap g-time">${label(f.time.label)}<h2 class="s-title">${f.time.title}</h2>
        ${f.time.phases.map(p => `<div class="g-phase"><header><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></header><ol>${p[2].map(e => `<li class="${e[2] ? 'mark' : ''}"><time>${esc(e[0])}</time><p>${e[2] ? `<b>${esc(e[2])}</b>` : ''}${esc(e[1])}</p></li>`).join('')}</ol></div>`).join('')}
      </section>
      <section class="g-turn"><div>${label(f.turn.label)}<h2>${esc(f.turn.title).replace('. ', '.<br>')}</h2><p class="g-tell">${esc(f.turn.text)}</p>
        <div class="g-swap"><div class="was"><h3>${esc(f.turn.was)}</h3><div class="g-loose" aria-hidden="true"><span>${esc(f.turn.wasA)}</span><i>?</i><span>${esc(f.turn.wasB)}</span></div><p>${esc(f.turn.wasNote)}</p></div><div class="now"><h3>${esc(f.turn.now)}</h3>${shot('ges3', f.turn.cap)}<p>${esc(f.turn.nowNote)}</p></div></div></div>
      </section>
      <section class="s-wrap g-pass"><div>${label(f.pass.label)}<h2>${f.pass.title}</h2>${shot('ges2', f.pass.cap)}</div><dl>${f.pass.items.map(x => `<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl></section>
      <section class="s-wrap g-areas">${label(f.areas.label)}<h2 class="s-title">${f.areas.title}</h2>
        <table><thead><tr><td></td><th scope="col">${esc(f.areas.was)}</th><th scope="col">${esc(f.areas.now)}</th></tr></thead><tbody>${f.areas.rows.map(r => `<tr><th scope="row">${esc(r[0])}</th><td><s>${esc(r[1])}</s></td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table>
      </section>
      <section class="g-bugs"><div class="s-wrap">${label(f.bugs.label)}<h2 class="s-title">${f.bugs.title}</h2><p>${esc(f.bugs.sub)} <span>${esc(f.bugs.hint)} →</span></p></div>
        <div class="g-board" tabindex="0" role="region" aria-label="${esc(f.bugs.label)}">${f.bugs.cols.map(k => `<div><h3>${esc(k[0])} <span>${k[1].length}</span></h3><ul>${k[1].map(x => `<li><p>${esc(x[1])}</p><p class="ok">${esc(x[2])}</p><time>${esc(x[0])}</time></li>`).join('')}</ul></div>`).join('')}</div>
      </section>
      <section class="s-wrap g-dec">${label(f.dec.label)}<h2 class="s-title">${f.dec.title}</h2>
        <div class="g-grid"><article class="priv"><h3>${esc(f.dec.priv[0])}</h3><p>${esc(f.dec.priv[1])}</p><ol>${f.dec.priv[2].map(x => `<li>${esc(x)}</li>`).join('')}</ol></article>
        <article class="cut"><h3>${esc(f.dec.cut[0])}</h3><ul>${f.dec.cut[2].map(x => `<li><s>${esc(x)}</s></li>`).join('')}</ul><p>${esc(f.dec.cut[1])}</p></article>
        ${f.dec.items.map(x => `<article><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></article>`).join('')}</div>
      </section>
      <section class="s-wrap g-nums">${label(f.nums.label)}
        <div class="g-big"><b>${esc(f.nums.big[0])}</b><p>${esc(f.nums.big[1])}</p></div>
        <ul>${f.nums.items.map(n => `<li><b>${esc(n[0])}</b><span>${esc(n[1])}</span></li>`).join('')}</ul>
        <p class="g-mon"><span>${esc(f.nums.mon[0])}</span>${f.nums.mon[1].map(m => `<span><b>${esc(m[0])}</b> ${esc(m[1])}</span>`).join('')}</p>
      </section>
      <section class="s-wrap g-learn">${label(f.learn.label)}${f.learn.items.map(x => `<div><h2>${esc(x[0])}</h2><p>${esc(x[1])}</p></div>`).join('')}</section>
      <section class="s-wrap g-next"><div><div class="g-tab" aria-hidden="true"><i></i><span><b>(3)</b> ${esc(f.next.tab)}</span><u>✕</u></div>${label(f.next.label)}<h2>${esc(f.next.title)}</h2><p>${esc(f.next.text)}</p></div>
        <ul>${f.next.items.map(x => `<li><small>${esc(x[0])}</small><h3>${esc(x[1])}</h3><p>${esc(x[2])}</p></li>`).join('')}</ul></section>`;
  }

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
      <div class="c-cover"><figure><img src="img/${project.cover}.jpg" alt="${esc(c.title)}"${project.coverPos ? ` style="object-position:${project.coverPos};transform-origin:${project.coverPos}"` : ''}></figure></div>
      ${c.full ? full(c, t) : `<section class="c-text">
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
      </section>`}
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
