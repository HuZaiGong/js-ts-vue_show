/* ============================================
   Common JS: Utilities / Navigation / Canvas
   v2: added clamp, drawRoundedRect, hsl, dist
   ============================================ */

const Utils = Object.freeze({
  // ===== Math =====
  lerp: (a, b, t) => a + (b - a) * t,
  clamp: (v, min, max) => v < min ? min : v > max ? max : v,
  rand: (a, b) => Math.random() * (b - a) + a,
  randInt: (a, b) => Math.floor(Math.random() * (b - a + 1)),
  pick: arr => arr[Math.floor(Math.random() * arr.length)],
  dist: (x1, y1, x2, y2) => Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2),
  TAU: Math.PI * 2,

  // ===== Array =====
  swapRemove(arr, i) {
    const last = arr.pop();
    if (i < arr.length) arr[i] = last;
    return last;
  },

  // ===== Canvas helpers =====
  /**
   * HSL color string — faster to compose than hex for variations.
   * @param {number} h 0-360
   * @param {number} s 0-100
   * @param {number} l 0-100
   * @param {number} [a] 0-1 opacity
   */
  hsl(h, s, l, a) {
    return a != null
      ? `hsla(${h},${s}%,${l}%,${a})`
      : `hsl(${h},${s}%,${l}%)`;
  },

  /**
   * Draw a rounded rectangle path (no fill/stroke).
   * Polyfill for CanvasRenderingContext2D.roundRect.
   */
  drawRoundedRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  },

  /**
   * Fit a canvas to its container with DPR scaling.
   * Returns { ctx, w, h, dpr }
   */
  fitCanvas(canvas, container) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = container.getBoundingClientRect();
    const w = r.width, h = r.height;

    const needsResize = canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr);
    if (needsResize) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
    }

    let ctx = canvas._ctx;
    if (!ctx) {
      ctx = canvas.getContext('2d', { alpha: true });
      canvas._ctx = ctx;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h, dpr };
  },
});

/**
 * Highlight the active nav link based on current page.
 */
function initNav() {
  const path = location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.nav-link');
  for (let i = 0; i < links.length; i++) {
    const href = links[i].getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      links[i].classList.add('active');
    }
  }
}

document.addEventListener('DOMContentLoaded', initNav);
