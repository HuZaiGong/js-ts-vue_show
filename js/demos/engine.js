/* ============================================
   Demo Engine v2
   - Page Visibility API: pause when tab hidden
   - FPS counter for performance monitoring
   - Exposed canvas dimensions via getters
   - Configurable defaults
   ============================================ */

window.DemoEngine = (() => {
  'use strict';

  const {
    lerp, rand, randInt, pick, TAU, swapRemove, fitCanvas, clamp,
    drawRoundedRect, hsl
  } = Utils;

  // ===== DOM refs =====
  const canvas = document.getElementById('mainCanvas');
  const demoArea = document.getElementById('demoArea');
  const titleEl = document.getElementById('demoTitle');
  const descEl = document.getElementById('demoDesc');
  const badgeEl = document.getElementById('codeBadge');

  // ===== State =====
  let ctx, W, H;
  const registry = {};
  let activeDemo = null;
  let animId = null, lastTs = 0;
  let currentCleanup = null;
  let paused = false;

  // ===== FPS Monitor =====
  const fps = { value: 60, frames: 0, elapsed: 0 };

  function fit() {
    ({ ctx, w: W, h: H } = fitCanvas(canvas, demoArea));
  }

  // ===== Registration =====
  function register(id, config) {
    registry[id] = config;
  }

  // ===== Switching =====
  function switchTo(id) {
    if (animId) { cancelAnimationFrame(animId); animId = null; }
    if (currentCleanup) { currentCleanup(); currentCleanup = null; }

    const d = registry[id];
    if (!d) { console.warn('[DemoEngine] Unknown demo:', id); return; }
    activeDemo = id;

    // Update UI
    titleEl.textContent = d.title;
    descEl.textContent = d.desc;
    badgeEl.innerHTML = d.code;

    fit();
    if (d.init) {
      const cleanup = d.init(ctx, W, H);
      if (typeof cleanup === 'function') currentCleanup = cleanup;
    }

    lastTs = performance.now();
    fps.frames = 0; fps.elapsed = 0;

    animId = requestAnimationFrame(function loop(ts) {
      if (paused) { animId = requestAnimationFrame(loop); return; }

      const dt = Math.min((ts - lastTs) / 1000, .05);
      lastTs = ts;

      // FPS calculation
      fps.frames++;
      fps.elapsed += dt;
      if (fps.elapsed >= .5) {
        fps.value = Math.round(fps.frames / fps.elapsed);
        fps.frames = 0; fps.elapsed = 0;
      }

      ctx.clearRect(0, 0, W, H);
      d.update(dt, ctx, W, H);
      animId = requestAnimationFrame(loop);
    });
  }

  // ===== Tab wiring =====
  function initTabs() {
    const btns = document.querySelectorAll('.demo-btn');
    for (let i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', () => {
        const id = btns[i].dataset.demo;
        if (id === activeDemo) return;
        for (let j = 0; j < btns.length; j++) btns[j].classList.remove('active');
        btns[i].classList.add('active');
        switchTo(id);
      });
    }
  }

  // ===== Page Visibility =====
  function initVisibility() {
    document.addEventListener('visibilitychange', () => {
      paused = document.hidden;
      if (!paused) lastTs = performance.now(); // avoid dt spike
    });
  }

  // ===== Boot =====
  function boot() {
    initTabs();
    initVisibility();
    const first = document.querySelector('.demo-btn.active');
    if (first) switchTo(first.dataset.demo);

    let rt;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => { if (activeDemo) switchTo(activeDemo); }, 150);
    });
  }

  return {
    register, switchTo, boot,
    // Utils re-export
    lerp, rand, randInt, pick, TAU, swapRemove, clamp,
    drawRoundedRect, hsl,
    // Getters
    get demoArea() { return demoArea; },
    get canvas() { return canvas; },
    get ctx() { return ctx; },
    get W() { return W; },
    get H() { return H; },
    get fps() { return fps.value; },
    get activeDemo() { return activeDemo; },
  };
})();
