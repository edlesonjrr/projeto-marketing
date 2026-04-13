'use strict';

import {
  initPageLoader, triggerHeroReveal, initHeroCounters,
  initThreeBackground, initHeroParallax, initImageFallbacks, initPanelLoop,
} from './hero.js';

import {
  initProgressBar, initNavScroll, initNavIndicator,
  initBurgerMenu, initSmoothScroll, initCustomCursor,
} from './navbar.js';

import {
  initScrollReveal, initCounters, initMetricBars, initFunnelReveal,
  initTiltEffect, initSkillTags, initGlitchRetrigger, initActiveNav,
  initCtaPulse, initFunnelHover, initFunnelInteractive, initTestimonialsCarousel,
  initWppFloat, initUrgencyCounter, initAboutParallax,
} from './animations.js';

function initImmediate() {
  initCustomCursor();
  initProgressBar();
  initNavScroll();
  initNavIndicator();
  initBurgerMenu();
  initSmoothScroll();
}

function initAfterLoader() {
  triggerHeroReveal();
  initHeroCounters();
  initHeroParallax();
  initImageFallbacks();
  initPanelLoop();

  if (typeof THREE !== 'undefined') initThreeBackground();
  else on(window, 'load', () => { if (typeof THREE !== 'undefined') initThreeBackground(); });

  initScrollReveal();
  initCounters();
  initMetricBars();
  initFunnelReveal();
  initTiltEffect();
  initSkillTags();
  initGlitchRetrigger();
  initActiveNav();
  initCtaPulse();
  initFunnelHover();
  initFunnelInteractive();
  initTestimonialsCarousel();
  initWppFloat();
  initUrgencyCounter();
  initAboutParallax();
}

initImmediate();
initPageLoader().then(initAfterLoader);