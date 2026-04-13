'use strict';

import { qs, qsAll, on, createObserver, hasHover, getDelay, animateCounter } from './utils.js';

export function initScrollReveal() {
  const els = qsAll('.reveal-up, .reveal-left, .reveal-right');
  if (!els.length) return;
  const outside = [...els].filter(el => !el.closest('.hero'));
  createObserver(outside, (entry, obs) => {
    const delay = getDelay(entry.target);
    setTimeout(() => entry.target.classList.add('revealed'), delay);
    obs.unobserve(entry.target);
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
}

export function initCounters() {
  const counters = qsAll('[data-count]');
  if (!counters.length) return;
  createObserver(counters, (entry, obs) => {
    const target = parseInt(entry.target.dataset.count, 10);
    if (!isNaN(target)) animateCounter(entry.target, target, 1800);
    obs.unobserve(entry.target);
  }, { threshold: 0.4 });
}

export function initMetricBars() {
  const section = qs('#results');
  if (!section) return;
  createObserver([section], (entry, obs) => {
    entry.target.querySelectorAll(".metric-card__bar-fill[data-pct]").forEach((fill, i) => {
      setTimeout(() => {
        fill.style.width = fill.dataset.pct + '%';
        setTimeout(() => fill.classList.add('filled'), 1900);
      }, 300 + i * 80);
    });
    obs.unobserve(entry.target);
  }, { threshold: 0.2 });
}

export function initFunnelReveal() {
  const funnel = qs('.funnel-card');
  if (!funnel) return;
  createObserver([funnel], (entry, obs) => {
    entry.target.querySelectorAll('.funnel__progress-fill').forEach((fill, i) => {
      setTimeout(() => { fill.style.width = fill.style.width || fill.getAttribute('style')?.match(/width:([^;]+)/)?.[1] || '0%'; }, 200 + i * 200);
    });
    obs.unobserve(entry.target);
  }, { threshold: 0.3 });
}

export function initTiltEffect() {
  if (!hasHover()) return;
  qsAll('.service-card, .metric-card, .pain-card, .proof-card').forEach(card => {
    card.classList.add('tilt');
    on(card, 'mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
      const y = ((e.clientY - r.top) / r.height - 0.5) * -8;
      card.style.transform = `perspective(700px) rotateY(${x}deg) rotateX(${y}deg) translateY(-6px)`;
    });
    on(card, 'mouseleave', () => { card.style.transform = ''; });
  });
}

export function initSkillTags() {
  const container = qs('.about__skills');
  if (!container) return;
  const tags = qsAll('.skill-tag', container);
  createObserver([container], (entry, obs) => {
    tags.forEach((tag, i) => setTimeout(() => tag.classList.add('skill-tag--visible'), i * 80));
    obs.unobserve(entry.target);
  }, { threshold: 0.3 });
}

export function initGlitchRetrigger() {
  const el = qs('.glitch');
  if (!el) return;
  setInterval(() => { el.style.animation = 'none'; void el.offsetHeight; el.style.animation = ''; }, 6000);
}

export function initActiveNav() {
  const sections = qsAll('section[id]');
  const links = qsAll('.nav__link');
  if (!sections.length || !links.length) return;

  const indicator = qs('.nav__indicator');
  const linksWrap = qs('.nav__links');

  createObserver(sections, entry => {
    links.forEach(link => {
      const active = link.getAttribute('href') === '#' + entry.target.id;
      link.classList.toggle('nav__link--active', active);
      if (active && indicator && linksWrap) {
        const wr = linksWrap.getBoundingClientRect();
        const lr = link.getBoundingClientRect();
        indicator.style.left = (lr.left - wr.left) + 'px';
        indicator.style.width = lr.width + 'px';
        indicator.style.opacity = '1';
      }
    });
  }, { threshold: 0.45 });
}

export function initCtaPulse() {
  const btn = qs('.btn--wpp');
  if (!btn) return;
  setInterval(() => {
    btn.classList.add('btn--pulse');
    setTimeout(() => btn.classList.remove('btn--pulse'), 700);
  }, 4500);
}

export function initFunnelHover() {
  // mantido vazio — lógica migrada para initFunnelInteractive
}

export function initFunnelInteractive() {
  const card = qs('#js-funnel');
  if (!card) return;

  const steps = qsAll('.funnel__step', card);
  const roiEl = qs('.funnel-roi', card);
  const roiNum = qs('#js-funnel-roi');
  const tickerEl = qs('#js-funnel-ticker');

  const TICKER_MSGS = [
    'Novo lead convertido agora',
    'Campanha atingiu 10k impressões',
    'ROI subiu 12% essa semana',
    'Lead qualificado em Recife · há 2min',
    'Anúncio com 8% de CTR · ao vivo',
    'Meta Ads: custo por lead caiu 18%',
    'Google Ads: 3 conversões hoje',
    'Novo cliente fechado · Instagram',
  ];

  let tickerIdx = 0;
  let started = false;

  function rotateTicker() {
    if (!tickerEl) return;
    tickerIdx = (tickerIdx + 1) % TICKER_MSGS.length;
    tickerEl.style.animation = 'none';
    void tickerEl.offsetHeight;
    tickerEl.style.animation = '';
    tickerEl.textContent = TICKER_MSGS[tickerIdx];
  }

  function animateRoi() {
    if (!roiNum) return;
    let val = 0;
    const target = 480;
    const dur = 2000;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      roiNum.textContent = Math.floor(ease * target);
      if (p < 1) requestAnimationFrame(step);
      else roiNum.textContent = target;
    }
    requestAnimationFrame(step);
  }

  function animateNum(el, finalStr) {
    if (finalStr === '∞') {
      el.textContent = '0';
      setTimeout(() => { el.textContent = '∞'; }, 800);
      return;
    }
    const raw = parseInt(finalStr.replace(/[^0-9]/g, ''));
    if (isNaN(raw)) { el.textContent = finalStr; return; }
    const dur = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const val = Math.floor(ease * raw);
      if (finalStr.endsWith('k')) el.textContent = val >= 1000 ? (val / 1000).toFixed(1) + 'k' : val;
      else if (finalStr.endsWith('+')) el.textContent = val + '+';
      else el.textContent = val;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = finalStr;
    }
    requestAnimationFrame(tick);
  }

  function startFunnel() {
    if (started) return;
    started = true;

    steps.forEach((step, i) => {
      const delay = 200 + i * 280;
      setTimeout(() => {
        step.classList.add('is-active');

        // Barra de progresso
        const fill = step.querySelector('.funnel__progress-fill');
        const pct = step.dataset.pct;
        if (fill && pct) {
          setTimeout(() => { fill.style.width = pct + '%'; }, 150);
        }

        // Número animado
        const numEl = step.querySelector('.funnel__num');
        const final = step.dataset.final;
        if (numEl && final) animateNum(numEl, final);

        // ROI e ticker após último step
        if (i === steps.length - 1) {
          setTimeout(() => {
            if (roiEl) roiEl.classList.add('is-visible');
            animateRoi();
          }, 500);
        }
      }, delay);
    });

    // Ticker rotativo
    setInterval(rotateTicker, 3000);
  }

  // Observar quando o card entra na viewport
  createObserver([card], (entry, obs) => {
    startFunnel();
    obs.unobserve(card);
  }, { threshold: 0.3 });
}

/* Carrossel de depoimentos */
export function initTestimonialsCarousel() {
  const track = qs('.proof-track');
  const prevBtn = qs('.proof-btn--prev');
  const nextBtn = qs('.proof-btn--next');
  const dotsWrap = qs('.proof-dots');
  if (!track) return;

  const cards = qsAll('.proof-card', track);
  const isMobile = () => window.innerWidth < 680;
  let current = 0;
  let autoplay;

  const total = () => isMobile() ? cards.length : Math.ceil(cards.length / 2);

  function goTo(idx) {
    current = (idx + total()) % total();
    const card = cards[0];
    if (!card) return;
    const GAP = 24; // 1.5rem gap em px
    const cardW = card.getBoundingClientRect().width || card.offsetWidth;
    const offset = isMobile()
      ? current * (cardW + GAP)
      : current * (cardW * 2 + GAP);
    track.style.transform = `translateX(-${offset}px)`;
    qsAll('.proof-dot', dotsWrap).forEach((d, i) => d.classList.toggle('proof-dot--active', i === current));
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    for (let i = 0; i < total(); i++) {
      const d = document.createElement('div');
      d.className = 'proof-dot' + (i === 0 ? ' proof-dot--active' : '');
      on(d, 'click', () => { goTo(i); resetAuto(); });
      dotsWrap.appendChild(d);
    }
  }

  function resetAuto() {
    clearInterval(autoplay);
    autoplay = setInterval(() => goTo(current + 1), 5000);
  }

  buildDots();
  on(window, 'resize', () => { buildDots(); goTo(0); });

  if (prevBtn) on(prevBtn, 'click', () => { goTo(current - 1); resetAuto(); });
  if (nextBtn) on(nextBtn, 'click', () => { goTo(current + 1); resetAuto(); });

  resetAuto();
}

/* WhatsApp flutuante */
export function initWppFloat() {
  const btn = qs('.wpp-float__btn');
  if (!btn) return;
  // vibração periódica
  setInterval(() => {
    btn.style.animation = 'none';
    void btn.offsetHeight;
    btn.style.animation = '';
    btn.classList.add('wpp-shake');
    setTimeout(() => btn.classList.remove('wpp-shake'), 600);
  }, 8000);
}

/* Urgência: contador de vagas */
export function initUrgencyCounter() {
  const el = qs('.cta-section__vagas');
  if (!el) return;
  let vagas = 3;
  el.textContent = vagas;
}

/* Parallax da foto do sobre */
export function initAboutParallax() {
  if (!hasHover()) return;
  const photo = qs('.about__photo');
  if (!photo) return;
  on(window, 'scroll', () => {
    const rect = photo.closest('.about').getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) return;
    const pct = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    photo.style.transform = `translateY(${(pct - 0.5) * -20}px)`;
  }, true);
}