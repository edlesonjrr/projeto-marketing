'use strict';

import { qs, qsAll, on, hasHover, getDelay, animateCounter, checkImage, extractBgUrl } from './utils.js';

export function initPageLoader() {
  return new Promise((resolve) => {
    const loader = qs('#js-page-loader');
    if (!loader) { resolve(); return; }
    let resolved = false;
    function hide() {
      if (resolved) return;
      resolved = true;
      setTimeout(() => { loader.classList.add('page-loader--hidden'); resolve(); }, 900);
    }
    on(window, 'load', hide);
    if (document.readyState === 'complete') hide();
  });
}

export function triggerHeroReveal() {
  const heroEls = qsAll('.hero .reveal-up');
  heroEls.forEach((el) => {
    const delay = getDelay(el) + 280;
    setTimeout(() => el.classList.add('revealed'), delay);
  });
}

export function initHeroCounters() {
  setTimeout(() => {
    qsAll('.hero__stat-num[data-count]').forEach(el => {
      animateCounter(el, parseInt(el.dataset.count, 10), 2200);
    });
  }, 1500);
}

/* ============================================================
   PANEL LOOP — aparece alternadamente + mantém hover
   ============================================================ */
export function initPanelLoop() {
  const photoLeft = qs('.hero__panel--left  .hero__panel-photo');
  const photoRight = qs('.hero__panel--right .hero__panel-photo');
  if (!photoLeft || !photoRight) return;

  const INTERVAL = 3500;
  let step = 0;

  function show(el) {
    el.style.opacity = '1';
    el.style.transition = 'opacity 1s ease';
  }
  function hide(el) {
    el.style.opacity = '0';
    el.style.transition = 'opacity 1s ease';
  }

  function tick() {
    if (step === 0) {
      show(photoLeft);
      hide(photoRight);
    } else {
      show(photoRight);
      hide(photoLeft);
    }
    step = step === 0 ? 1 : 0;
  }

  // Garante que ambas estão visíveis inicialmente via style inline
  show(photoLeft);
  show(photoRight);

  setTimeout(() => {
    tick();
    setInterval(tick, INTERVAL);
  }, 800);
}

export function initThreeBackground() {
  if (typeof THREE === 'undefined') return;
  const canvas = qs('#js-hero-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(72, canvas.offsetWidth / canvas.offsetHeight, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
  renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.2));
  renderer.setClearColor(0x000000, 0);

  const COUNT = window.innerWidth < 600 ? 60 : 120;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(COUNT * 3);
  const vels = [];

  for (let i = 0; i < COUNT; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 16;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 7;
    vels.push({
      x: (Math.random() - 0.5) * 0.007,
      y: (Math.random() - 0.5) * 0.007,
      z: (Math.random() - 0.5) * 0.003,
    });
  }

  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ size: 0.035, color: 0xe8ff00, transparent: true, opacity: 0.65, sizeAttenuation: true });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  const lineMat = new THREE.LineBasicMaterial({ color: 0xe8ff00, transparent: true, opacity: 0.05 });
  const lineVerts = [];
  const COLS = 10, ROWS = 7;
  for (let i = 0; i <= COLS; i++) { const x = -8 + (16 / COLS) * i; lineVerts.push(x, -4.5, 0, x, 4.5, 0); }
  for (let i = 0; i <= ROWS; i++) { const y = -4 + (8 / ROWS) * i; lineVerts.push(-8, y, 0, 8, y, 0); }

  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lineVerts), 3));
  const gridLines = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(gridLines);

  let targetRotX = 0, targetRotY = 0;
  on(document, 'mousemove', (e) => {
    targetRotY = ((e.clientX / window.innerWidth) - 0.5) * 0.28;
    targetRotX = ((e.clientY / window.innerHeight) - 0.5) * 0.13;
  });

  on(window, 'resize', () => {
    const w = canvas.offsetWidth, h = canvas.offsetHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  let frame = 0;
  function animate() {
    requestAnimationFrame(animate);
    frame += 0.004;
    const p = geo.attributes.position;
    for (let i = 0; i < COUNT; i++) {
      p.array[i * 3] += vels[i].x;
      p.array[i * 3 + 1] += vels[i].y;
      p.array[i * 3 + 2] += vels[i].z;
      if (p.array[i * 3] > 8) p.array[i * 3] = -8;
      if (p.array[i * 3] < -8) p.array[i * 3] = 8;
      if (p.array[i * 3 + 1] > 4.5) p.array[i * 3 + 1] = -4.5;
      if (p.array[i * 3 + 1] < -4.5) p.array[i * 3 + 1] = 4.5;
    }
    p.needsUpdate = true;
    points.rotation.y += (targetRotY - points.rotation.y) * 0.025;
    points.rotation.x += (targetRotX - points.rotation.x) * 0.025;
    gridLines.rotation.y += (targetRotY * 0.4 - gridLines.rotation.y) * 0.018;
    points.position.y = Math.sin(frame) * 0.08;
    renderer.render(scene, camera);
  }
  animate();
}

export function initHeroParallax() {
  if (!hasHover()) return;
  const panelLeft = qs('#js-panel-left');
  const panelRight = qs('#js-panel-right');
  const logoWrap = qs('#js-hero-logo');

  on(document, 'mousemove', (e) => {
    const cx = (e.clientX / window.innerWidth) - 0.5;
    const cy = (e.clientY / window.innerHeight) - 0.5;
    if (panelLeft) panelLeft.style.transform = `translate(${cx * 9}px, ${cy * 5}px)`;
    if (panelRight) panelRight.style.transform = `translate(${cx * -9}px, ${cy * 5}px)`;
  });

  if (logoWrap) {
    on(window, 'scroll', () => {
      logoWrap.style.transform = `translateY(${window.scrollY * 0.1}px)`;
    }, true);
  }

  initLogoMagnet();
}

function initLogoMagnet() {
  const logoWrap = qs('#js-hero-logo');
  if (!logoWrap || !hasHover()) return;
  let isHovering = false;

  on(logoWrap, 'mouseenter', () => { isHovering = true; });
  on(logoWrap, 'mouseleave', () => {
    isHovering = false;
    const img = logoWrap.querySelector('.hero__logo-img');
    if (img) { img.style.transform = ''; img.style.transition = 'transform 0.4s ease'; }
  });
  on(logoWrap, 'mousemove', (e) => {
    if (!isHovering) return;
    const rect = logoWrap.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    const img = logoWrap.querySelector('.hero__logo-img');
    if (img) { img.style.transform = `translate(${dx * 7}px, ${dy * 7}px) scale(1.04)`; img.style.transition = 'transform 0.2s ease'; }
  });
}

export function initImageFallbacks() {
  qsAll('.hero__panel-photo').forEach(el => {
    const src = extractBgUrl(el);
    if (!src) return;
    checkImage(src, null, () => {
      el.style.backgroundImage = '';
      const fb = el.querySelector('.hero__panel-fallback');
      if (fb) fb.style.display = 'flex';
    });
  });

  qsAll('.hero__panel-wrap').forEach(wrap => {
    const photo = wrap.querySelector('.hero__panel-photo');
    const chromaR = wrap.querySelector('.hero__chroma-r');
    const chromaB = wrap.querySelector('.hero__chroma-b');
    if (!photo || !chromaR || !chromaB) return;
    const src = extractBgUrl(photo);
    if (src) { chromaR.style.backgroundImage = `url('${src}')`; chromaB.style.backgroundImage = `url('${src}')`; }
  });

  const logoImg = qs('.hero__logo-img');
  if (logoImg) {
    const src = extractBgUrl(logoImg);
    if (src) {
      checkImage(src, () => {
        const fb = logoImg.querySelector('.hero__logo-fallback');
        if (fb) fb.style.display = 'none';
      }, () => { logoImg.style.backgroundImage = ''; });
    }
  }

  const aboutPhoto = qs('.about__photo');
  if (aboutPhoto) {
    const src = extractBgUrl(aboutPhoto);
    if (src) {
      checkImage(src, () => {
        const fb = aboutPhoto.querySelector('.about__photo-fallback');
        if (fb) fb.style.display = 'none';
      }, () => { aboutPhoto.style.backgroundImage = ''; });
    }
  }
}