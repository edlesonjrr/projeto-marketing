'use strict';

import { qs, qsAll, on } from './utils.js';

export function initProgressBar() {
  const bar = qs('#js-progress-bar');
  if (!bar) return;
  on(window, 'scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
  }, true);
}

export function initNavScroll() {
  const nav = qs('#js-nav');
  if (!nav) return;
  let lastY = 0;
  on(window, 'scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('nav--scrolled', y > 60);
    nav.classList.toggle('nav--hidden', y > lastY && y > 200);
    lastY = y;
  }, true);
}

export function initNavIndicator() {
  const links = qsAll('.nav__link');
  if (!links.length) return;

  const indicator = document.createElement('div');
  indicator.className = 'nav__indicator';
  const linksWrap = qs('.nav__links');
  if (!linksWrap) return;
  linksWrap.appendChild(indicator);

  function moveIndicator(el) {
    const wrapRect = linksWrap.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    indicator.style.left = (elRect.left - wrapRect.left) + 'px';
    indicator.style.width = elRect.width + 'px';
    indicator.style.opacity = '1';
  }

  links.forEach(link => {
    on(link, 'mouseenter', () => moveIndicator(link));
  });

  linksWrap.addEventListener('mouseleave', () => {
    const active = qs('.nav__link--active', linksWrap);
    if (active) moveIndicator(active);
    else indicator.style.opacity = '0';
  });

  const active = qs('.nav__link--active', linksWrap);
  if (active) moveIndicator(active);
  else indicator.style.opacity = '0';
}

export function initBurgerMenu() {
  const burger = qs('#js-nav-burger');
  const mobile = qs('#js-nav-mobile');
  if (!burger || !mobile) return;

  function toggle(forceClose = false) {
    const isOpen = forceClose ? false : !burger.classList.contains('nav__burger--open');
    burger.classList.toggle('nav__burger--open', isOpen);
    mobile.classList.toggle('nav__mobile--open', isOpen);
    burger.setAttribute('aria-expanded', isOpen.toString());
  }

  on(burger, 'click', () => toggle());
  qsAll('a', mobile).forEach(a => on(a, 'click', () => toggle(true)));
  on(document, 'keydown', e => { if (e.key === 'Escape') toggle(true); });
}

export function initSmoothScroll() {
  qsAll('a[href^="#"]').forEach(anchor => {
    on(anchor, 'click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      const target = qs(id);
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
}

export function initCustomCursor() {
  const cursor = qs('#js-cursor');
  const follower = qs('#js-cursor-follower');
  if (!cursor || !follower) return;
  if (!window.matchMedia('(hover: hover)').matches) return;

  let mX = 0, mY = 0, fX = 0, fY = 0;
  on(document, 'mousemove', e => {
    mX = e.clientX; mY = e.clientY;
    cursor.style.left = mX + 'px';
    cursor.style.top = mY + 'px';
  });

  (function loop() {
    fX += (mX - fX) * 0.1;
    fY += (mY - fY) * 0.1;
    follower.style.left = fX + 'px';
    follower.style.top = fY + 'px';
    requestAnimationFrame(loop);
  })();

  qsAll('a, button, .btn, .pain-card, .service-card, .metric-card, .proof-card, .funnel__step, .wpp-float__btn').forEach(el => {
    on(el, 'mouseenter', () => { cursor.classList.add('cursor--active'); follower.classList.add('cursor-follower--big'); });
    on(el, 'mouseleave', () => { cursor.classList.remove('cursor--active'); follower.classList.remove('cursor-follower--big'); });
  });
}