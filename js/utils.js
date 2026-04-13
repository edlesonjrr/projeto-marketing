/**
 * UTILS.JS
 * Funções utilitárias reutilizáveis em todo o projeto.
 * Sem dependências externas.
 */

'use strict';

/**
 * Seleciona um elemento do DOM.
 * @param {string} selector
 * @param {Element} [context=document]
 * @returns {Element|null}
 */
export function qs(selector, context = document) {
  return context.querySelector(selector);
}

/**
 * Seleciona múltiplos elementos do DOM.
 * @param {string} selector
 * @param {Element} [context=document]
 * @returns {NodeList}
 */
export function qsAll(selector, context = document) {
  return context.querySelectorAll(selector);
}

/**
 * Adiciona event listener com opção passiva.
 * @param {EventTarget} el
 * @param {string} event
 * @param {Function} handler
 * @param {boolean} [passive=false]
 */
export function on(el, event, handler, passive = false) {
  if (!el) return;
  el.addEventListener(event, handler, { passive });
}

/**
 * Remove event listener.
 */
export function off(el, event, handler) {
  if (!el) return;
  el.removeEventListener(event, handler);
}

/**
 * Animação de contador numérico com easing.
 * @param {Element} el       - Elemento DOM que receberá o número
 * @param {number}  target   - Valor final
 * @param {number}  duration - Duração em ms (padrão: 1800)
 */
export function animateCounter(el, target, duration = 1800) {
  if (!el) return;

  let startTime = null;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed  = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    el.textContent = Math.floor(easeOutCubic(progress) * target);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target;
    }
  }

  requestAnimationFrame(step);
}

/**
 * Cria um IntersectionObserver e o aplica em múltiplos elementos.
 * @param {NodeList|Element[]} elements
 * @param {Function}           callback  - Chamado com (entry, observer)
 * @param {object}             [options]
 * @returns {IntersectionObserver}
 */
export function createObserver(elements, callback, options = {}) {
  const defaults = { threshold: 0.12, rootMargin: '0px 0px -50px 0px' };
  const opts     = { ...defaults, ...options };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        callback(entry, observer);
      }
    });
  }, opts);

  elements.forEach(el => observer.observe(el));
  return observer;
}

/**
 * Verifica se o dispositivo tem suporte a hover (não-touch).
 * @returns {boolean}
 */
export function hasHover() {
  return window.matchMedia('(hover: hover)').matches;
}

/**
 * Lê delay de data-delay de um elemento (em segundos → ms).
 * @param {Element} el
 * @returns {number} ms
 */
export function getDelay(el) {
  return parseFloat(el?.dataset?.delay || 0) * 1000;
}

/**
 * Verifica se uma URL de imagem é válida (carrega).
 * @param {string}   src
 * @param {Function} onLoad
 * @param {Function} onError
 */
export function checkImage(src, onLoad, onError) {
  if (!src) { onError?.(); return; }
  const img  = new Image();
  img.onload  = onLoad;
  img.onerror = onError;
  img.src     = src;
}

/**
 * Extrai a URL de um inline style background-image.
 * @param {Element} el
 * @returns {string|null}
 */
export function extractBgUrl(el) {
  const style = el?.getAttribute('style') || '';
  const match = style.match(/url\(['"]?([^'"]+)['"]?\)/);
  return match ? match[1] : null;
}
