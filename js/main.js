/* =========================================================
   GECKO STORE — interações e animações de scroll
   GSAP + ScrollTrigger + MotionPath + Lenis
   ========================================================= */
(() => {
  const WA_NUMBER = '5538999194595';
  const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const animate = hasGsap && !reduce;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- ano ---------- */
  $$('.js-year').forEach(el => (el.textContent = new Date().getFullYear()));

  /* ---------- PRODUTOS ---------- */
  const products = window.GECKO_PRODUCTS || [];
  const grid = $('.js-grid');
  const catLabel = { camisetas: 'Camisetas', social: 'Social', calcados: 'Calçados', calcas: 'Calças' };
  const priceText = (p) => (p.price ? brl(p.price) : 'Consulte');
  const orderMsg = (p, color) => {
    const peca = `${p.code} — ${p.name}${color ? ` (cor ${color})` : ''}`;
    return p.price
      ? `Olá, Gecko Store! Vi no site e tenho interesse na peça ${peca}, ${brl(p.price)}. Tem disponível?`
      : `Olá, Gecko Store! Vi no site e tenho interesse na peça ${peca}. Qual o valor e os tamanhos disponíveis?`;
  };
  const swatches = (p, i) => p.colors ? `
        <div class="swatches" role="group" aria-label="Cores">
          ${p.colors.map((c, k) => `<button class="swatch${k === 0 ? ' is-active' : ''}" style="--c:${c.hex}" data-p="${i}" data-k="${k}" aria-label="${c.name}" title="${c.name}"></button>`).join('')}
        </div>` : '';

  grid.innerHTML = products.map((p, i) => `
    <article class="card" data-cat="${p.cat}" data-i="${i}" data-k="0">
      <div class="card__media" data-cursor="view" role="button" tabindex="0" aria-label="Ver detalhes: ${p.name}">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="card__code mono">${p.code}</span>
        <span class="card__price-tag">${priceText(p)}</span>
        <a class="card__buy" href="${waLink(orderMsg(p, p.colors && p.colors[0].name))}" target="_blank" rel="noopener">
          <svg><use href="#i-whats"/></svg>${p.price ? 'Pedir no Zap' : 'Consultar no Zap'}
        </a>
      </div>
      <div class="card__info">
        <div>
          <h3 class="card__name">${p.name}</h3>
          <p class="card__meta mono">${catLabel[p.cat] || ''} · ${p.colors ? `${p.colors.length} cores` : p.details[p.details.length > 2 ? 2 : p.details.length - 1]}</p>
          ${swatches(p, i)}
        </div>
        <span class="card__price">${priceText(p)}</span>
      </div>
    </article>`).join('');

  /* troca de cor no card */
  const setColor = (card, k) => {
    const p = products[+card.dataset.i];
    const c = p.colors[k];
    card.dataset.k = k;
    $$('.swatch', card).forEach((s, j) => s.classList.toggle('is-active', j === k));
    const img = $('.card__media img', card);
    img.src = c.img; img.alt = `${p.name} — ${c.name}`;
    $('.card__buy', card).href = waLink(orderMsg(p, c.name));
  };
  grid.addEventListener('click', (e) => {
    const sw = e.target.closest('.swatch');
    if (sw) setColor(sw.closest('.card'), +sw.dataset.k);
  });

  /* filtros */
  $$('.filter').forEach(btn => btn.addEventListener('click', () => {
    $$('.filter').forEach(b => b.classList.toggle('is-active', b === btn));
    const f = btn.dataset.filter;
    const cards = $$('.card', grid);
    const apply = () => {
      cards.forEach(c => c.classList.toggle('is-hidden', f !== 'todos' && c.dataset.cat !== f));
      if (animate) {
        gsap.fromTo($$('.card:not(.is-hidden)', grid), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .06, ease: 'power3.out' });
        ScrollTrigger.refresh();
      }
    };
    if (animate) {
      gsap.to(cards, { opacity: 0, y: -10, duration: .2, overwrite: true });
      gsap.delayedCall(.22, apply);
    } else apply();
  }));

  /* quick view */
  const qv = $('.qv');
  const qvColor = (p, k) => {
    const c = p.colors ? p.colors[k] : null;
    $('.qv__img img', qv).src = c ? c.img : p.img;
    $('.qv__img img', qv).alt = c ? `${p.name} — ${c.name}` : p.name;
    $('.qv__buy', qv).href = waLink(orderMsg(p, c && c.name));
    $$('.qv__colors button', qv).forEach((b, j) => b.classList.toggle('is-active', j === k));
  };
  const openQV = (p, k = 0) => {
    $('.qv__code', qv).textContent = `${p.code} · ${catLabel[p.cat] || ''}`;
    $('.qv__name', qv).textContent = p.name;
    $('.qv__price', qv).textContent = p.price ? brl(p.price) : 'Valor pelo WhatsApp';
    $('.qv__details', qv).innerHTML = p.details.map(d => `<li>${d}</li>`).join('');
    $('.qv__colors', qv).innerHTML = p.colors ? p.colors.map((c, j) =>
      `<button type="button" data-k="${j}" aria-label="Cor ${c.name}"><img src="${c.img}" alt=""><span class="mono">${c.name}</span></button>`).join('') : '';
    $('.qv__colors', qv).onclick = (e) => { const b = e.target.closest('button'); if (b) qvColor(p, +b.dataset.k); };
    $('.qv__buy span', qv).textContent = p.price ? 'Pedir no Zap' : 'Consultar no Zap';
    qvColor(p, k);
    qv.classList.add('is-open');
    qv.setAttribute('aria-hidden', 'false');
    lenis && lenis.stop();
    $('.qv__close', qv).focus();
  };
  const closeQV = () => {
    qv.classList.remove('is-open');
    qv.setAttribute('aria-hidden', 'true');
    lenis && lenis.start();
  };
  grid.addEventListener('click', (e) => {
    if (e.target.closest('.card__buy')) return;
    const media = e.target.closest('.card__media');
    if (media) { const card = media.closest('.card'); openQV(products[+card.dataset.i], +card.dataset.k || 0); }
  });
  grid.addEventListener('keydown', (e) => {
    const media = e.target.closest('.card__media');
    if (media && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openQV(products[+media.closest('.card').dataset.i]); }
  });
  $$('[data-close]', qv).forEach(el => el.addEventListener('click', closeQV));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeQV(); closeMenu(); } });

  /* ---------- HORÁRIO (fuso de Januária) ---------- */
  const now = () => {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const get = (t) => parts.find(p => p.type === t).value;
    const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { d: days[get('weekday')], m: (+get('hour') % 24) * 60 + +get('minute') };
  };
  const schedule = { 1: [540, 1080], 2: [540, 1080], 3: [540, 1080], 4: [540, 1080], 5: [540, 1080], 6: [540, 780] };
  const updateStatus = () => {
    const { d, m } = now();
    const s = schedule[d];
    const open = s && m >= s[0] && m < s[1];
    $$('.dot').forEach(dot => { dot.classList.toggle('is-open', !!open); dot.classList.toggle('is-closed', !open); });
    let long;
    if (open) {
      const left = s[1] - m;
      long = left <= 60 ? `Aberto agora · fecha em ${left} min` : `Aberto agora · até ${s[1] / 60}h`;
    } else {
      let nd = d, tries = 0;
      if (s && m < s[0]) long = `Fechado · abre hoje às ${s[0] / 60}h`;
      else {
        do { nd = (nd + 1) % 7; tries++; } while (!schedule[nd] && tries < 7);
        const names = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
        long = `Fechado · abre ${tries === 1 ? 'amanhã' : names[nd]} às ${schedule[nd][0] / 60}h`;
      }
    }
    $$('.js-status').forEach(el => (el.textContent = open ? 'Aberto agora · Januária-MG' : 'Fechado agora · Januária-MG'));
    $$('.js-status-long').forEach(el => (el.textContent = long));
    $$('.hours__list li').forEach(li => li.classList.toggle('is-today', li.dataset.days.split(',').includes(String(d))));
  };
  updateStatus();
  setInterval(updateStatus, 60000);

  /* ---------- MENU MOBILE ---------- */
  const burger = $('.nav__burger');
  const menu = $('.menu');
  function closeMenu() {
    document.body.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
  }
  burger.addEventListener('click', () => {
    const open = !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
  });

  /* rótulo duplicado no hover dos links */
  $$('.nav__link span').forEach(s => s.dataset.t = s.textContent);

  /* ---------- SEM ANIMAÇÃO: para aqui ---------- */
  let lenis = null;
  const loader = $('.loader');
  if (!animate) {
    loader && loader.remove();
    bindAnchors();
    return;
  }

  document.documentElement.classList.add('has-gsap');
  gsap.registerPlugin(ScrollTrigger);
  if (window.MotionPathPlugin) gsap.registerPlugin(MotionPathPlugin);

  /* ---------- LENIS (scroll suave) ---------- */
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  bindAnchors();

  /* ---------- SPLITS ---------- */
  $$('[data-split]').forEach(el => {
    el.innerHTML = [...el.textContent].map(c => `<span class="char">${c}</span>`).join('');
  });
  const highlight = ['2015.', 'feira,', 'Gecko', 'amigo.', 'brabo”'];
  $$('[data-words]').forEach(el => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w =>
      `<span class="w${highlight.includes(w) ? ' hl' : ''}">${w}</span>`).join(' ');
  });

  /* ---------- PRELOADER + INTRO ---------- */
  const num = $('.loader__num');
  const counter = { v: 0 };
  const intro = gsap.timeline({ paused: true });
  gsap.set('.hero__word .char', { yPercent: 105 });
  gsap.set('.hero__store i', { scaleX: 0 });
  intro
    .to('.hero__word .char', { yPercent: 0, duration: 1.2, stagger: .07, ease: 'expo.out' }, 0)
    .to('.hero__store i', { scaleX: 1, duration: 1.2, ease: 'expo.inOut' }, .2)
    .to('.hero__store span', { opacity: 1, duration: .8 }, .6)
    .to('.hero__meta > *', { opacity: 1, duration: .8, stagger: .1 }, .5)
    .fromTo('.hero__card', { opacity: 0, y: 120, scale: .85 }, { opacity: 1, y: 0, scale: 1, duration: 1.4, stagger: .12, ease: 'expo.out' }, .35)
    .fromTo('.hero__bottom > *', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, stagger: .1, ease: 'power3.out' }, .7)
    .fromTo('.hero__emblem', { opacity: 0, scale: .8, rotate: -20 }, { opacity: .06, scale: 1, rotate: 0, duration: 2, ease: 'expo.out' }, .2);

  gsap.fromTo('.loader__logo', { scale: .7, opacity: 0, filter: 'blur(8px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1.2, ease: 'expo.out' });
  const lt = gsap.timeline({
    onComplete: () => {
      loader.remove();
      lenis && lenis.start();
      ScrollTrigger.refresh();
    }
  });
  lt.to(counter, {
      v: 100, duration: 1.6, ease: 'power2.inOut',
      onUpdate: () => (num.textContent = Math.round(counter.v))
    })
    .to('.loader__inner', { y: -40, opacity: 0, duration: .5, ease: 'power2.in' })
    .to('.loader__panel', { yPercent: -100, duration: .7, ease: 'expo.inOut' }, '-=.1')
    .set(loader, { background: 'transparent' })
    .to('.loader__panel', { yPercent: -200, duration: .7, ease: 'expo.inOut' })
    .add(() => intro.play(), '-=.55');

  /* ---------- NAV ---------- */
  const nav = $('.nav');
  let lastY = window.scrollY;
  const onNavScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    if (!document.body.classList.contains('menu-open') && Math.abs(y - lastY) > 4) {
      nav.classList.toggle('is-hidden', y > lastY && y > 400);
    }
    lastY = y;
  };
  window.addEventListener('scroll', onNavScroll, { passive: true });
  onNavScroll();

  /* ---------- HERO: parallax ao rolar + mouse ---------- */
  gsap.to('.hero__title', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__card--1', { y: -260, rotate: -14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__card--2', { y: -420, rotate: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__card--3', { y: -160, rotate: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__emblem', { rotate: 25, scale: 1.15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  if (fine) {
    const cards = $$('.hero__card');
    const setters = cards.map(c => ({
      x: gsap.quickTo(c, 'x', { duration: .9, ease: 'power3.out' }),
      d: +c.dataset.depth || .5
    }));
    $('.hero').addEventListener('mousemove', (e) => {
      const rx = e.clientX / innerWidth - .5;
      setters.forEach(s => s.x(rx * 60 * s.d));
    });
  }

  /* ---------- MARQUEE com velocidade do scroll ---------- */
  $$('.marquee__row').forEach((row, i) => {
    const track = $('.marquee__track', row);
    // duplica conteúdo até cobrir 2x a largura
    while (track.scrollWidth < innerWidth * 2.2) track.innerHTML += track.innerHTML;
    const clone = track.cloneNode(true);
    row.appendChild(clone);
    const dir = i === 0 ? -1 : 1;
    const tl = gsap.fromTo([track, clone], { xPercent: dir === -1 ? 0 : -100 },
      { xPercent: dir === -1 ? -100 : 0, duration: 30 + i * 10, ease: 'none', repeat: -1 });
    tl.totalTime(tl.duration() * 500); // margem para rodar ao contrário
    ScrollTrigger.create({
      trigger: '.marquee', start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const sign = self.direction;
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 350, 5);
        gsap.to(tl, { timeScale: sign * boost, duration: .15, overwrite: true,
          onComplete: () => gsap.to(tl, { timeScale: sign, duration: 1.2 }) });
      }
    });
  });

  /* ---------- MANIFESTO: palavras acendem ---------- */
  gsap.to('.manifesto__text .w', {
    opacity: 1, stagger: .1, ease: 'none',
    scrollTrigger: { trigger: '.manifesto__text', start: 'top 80%', end: 'bottom 45%', scrub: true }
  });

  /* ---------- linhas de título ---------- */
  gsap.set('.line > span', { yPercent: 105 });
  $$('.line').forEach(line => {
    const s = $('span', line);
    gsap.to(s, { yPercent: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: line, start: 'top 90%' } });
  });

  /* ---------- HISTÓRIA: rolagem horizontal fixada ---------- */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const track = $('.story__track');
    const panels = $$('.story__panel');
    const dist = () => track.scrollWidth - innerWidth;
    const st = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: '.story', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
        onUpdate: (self) => {
          const n = Math.min(panels.length, Math.floor(self.progress * panels.length * .999) + 1);
          $('.js-story-n').textContent = String(n).padStart(2, '0');
        }
      }
    });
    // linha amarela + lagartixa andando sobre o fio
    const fill = $('.story__thread-fill');
    const walkerVars = {
      ease: 'none',
      onUpdate() { fill.style.strokeDashoffset = 1 - this.progress(); },
      scrollTrigger: { trigger: '.story', start: 'top top', end: () => '+=' + dist(), scrub: 1 }
    };
    if (window.MotionPathPlugin) {
      walkerVars.motionPath = { path: '#threadPath', align: '#threadPath', alignOrigin: [.5, .5] };
      walkerVars.rotate = 720; // selo rolando sobre o fio
    } else {
      walkerVars.opacity = 0;
    }
    gsap.to('.story__walker', walkerVars);
    panels.forEach(p => {
      const img = $('.story__img img', p);
      if (img && !p.classList.contains('story__panel--end')) {
        gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: st, start: 'left right', end: 'right left', scrub: true } });
      }
      gsap.from($$('.story__txt > *', p), { y: 60, opacity: 0, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: p, containerAnimation: st, start: 'left 70%' } });
    });
  });
  mm.add('(max-width: 900px)', () => {
    $$('.story__panel').forEach(p => {
      gsap.from(p, { y: 80, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 85%' } });
    });
  });

  /* ---------- COLEÇÃO ---------- */
  ScrollTrigger.batch('.card', {
    start: 'top 90%',
    onEnter: (b) => gsap.fromTo(b, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: .08, ease: 'expo.out', overwrite: true })
  });
  gsap.from('.filter', { y: 20, opacity: 0, stagger: .05, duration: .6, scrollTrigger: { trigger: '.filters', start: 'top 90%' } });

  /* ---------- LOOKS ---------- */
  gsap.fromTo('.looks__line--1', { xPercent: 0 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: '.looks', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.looks__line--2', { xPercent: -20 }, { xPercent: 10, ease: 'none', scrollTrigger: { trigger: '.looks', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('.looks__col').forEach(col => {
    const sp = +col.dataset.speed || 0;
    gsap.to(col, { yPercent: sp * 40, ease: 'none', scrollTrigger: { trigger: '.looks', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.looks__col img').forEach(img => {
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.looks__col figure').forEach(f => {
    gsap.from(f, { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 92%' } });
  });

  /* ---------- NÚMEROS ---------- */
  $$('[data-count]').forEach(el => {
    const o = { v: 0 }, target = +el.dataset.count;
    gsap.to(o, {
      v: target, duration: 2, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%' },
      onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('pt-BR'))
    });
  });
  gsap.from('.stat', { y: 40, opacity: 0, stagger: .1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.stats', start: 'top 85%' } });

  /* ---------- VISITE ---------- */
  gsap.from('.visit__photo', { clipPath: 'inset(100% 0 0 0 round 8px)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.visit__photo', start: 'top 85%' } });
  gsap.fromTo('.visit__photo img', { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.visit__photo', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.visit__map', { clipPath: 'inset(0 0 100% 0 round 8px)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.visit__map', start: 'top 85%' } });
  gsap.from('.hours, .visit__addr, .visit__actions', { y: 40, opacity: 0, stagger: .12, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.visit__info', start: 'top 70%' } });

  /* ---------- CTA ---------- */
  gsap.from('.cta__row', { yPercent: 100, opacity: 0, stagger: .12, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.cta', start: 'top 70%' } });
  gsap.fromTo('.cta__big', { scale: .9 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'center center', scrub: true } });

  /* ---------- FOOTER ---------- */
  gsap.from('.footer__word span', { yPercent: 100, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  /* ---------- BOTÕES FLUTUANTES ---------- */
  const float = $('.float');
  ScrollTrigger.create({
    trigger: '.hero', start: 'bottom 80%',
    onEnter: () => {
      gsap.to(float, { yPercent: 0, duration: .8, ease: 'back.out(1.6)' });
      float.classList.add('show-tip');
      setTimeout(() => float.classList.remove('show-tip'), 3500);
    },
    onLeaveBack: () => gsap.to(float, { yPercent: 160, duration: .5, ease: 'power3.in' })
  });
  gsap.set(float, { yPercent: 160 });

  /* ---------- CURSOR + MAGNÉTICO ---------- */
  if (fine) {
    const cur = $('.cursor');
    const cx = gsap.quickTo(cur, 'x', { duration: .25, ease: 'power3.out' });
    const cy = gsap.quickTo(cur, 'y', { duration: .25, ease: 'power3.out' });
    window.addEventListener('mousemove', (e) => { cx(e.clientX); cy(e.clientY); cur.classList.add('is-visible'); });
    document.addEventListener('mouseleave', () => cur.classList.remove('is-visible'));
    document.addEventListener('mouseover', (e) => {
      const v = e.target.closest('[data-cursor="view"]');
      const h = e.target.closest('a, button');
      cur.classList.toggle('is-view', !!v && !e.target.closest('.card__buy'));
      cur.classList.toggle('is-hover', !v && !!h);
    });

    $$('.magnetic').forEach(el => {
      const mx = gsap.quickTo(el, 'x', { duration: .6, ease: 'elastic.out(1, .4)' });
      const my = gsap.quickTo(el, 'y', { duration: .6, ease: 'elastic.out(1, .4)' });
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * .3);
        my((e.clientY - r.top - r.height / 2) * .4);
      });
      el.addEventListener('mouseleave', () => { mx(0); my(0); });
    });
  }

  window.addEventListener('load', () => ScrollTrigger.refresh());

  /* ---------- âncoras ---------- */
  function bindAnchors() {
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const target = id === '#topo' ? 0 : $(id);
      if (target === null) return;
      e.preventDefault();
      closeMenu();
      if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.6 });
      else (target === 0 ? window : target).scrollTo ? (target === 0 ? window.scrollTo({ top: 0, behavior: 'smooth' }) : target.scrollIntoView({ behavior: 'smooth' })) : null;
    }));
  }
})();
