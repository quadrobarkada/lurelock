window.__lurelock = true; // lets index.html know this file loaded
/* =====================================================================
   LureLock – lurelock.js
   Everything you're likely to tweak lives in CONFIG right below.
   Change a number, save, refresh the page. That's it.
   ===================================================================== */

const CONFIG = {
  // ---------- Draggable menu ("dock") ----------
  dock: {
    // Where the menu starts the very first time someone visits.
    // Options: 'top-center' | 'bottom-center' | 'top-left' | 'top-right'
    //          | 'bottom-left' | 'bottom-right' | 'left-middle' | 'right-middle'
    startPosition: 'top-center',

    // How "watery" it feels. These two numbers are the whole secret:
    //   stiffness: higher = snaps to your finger faster,  lower = lazier, floatier
    //   damping:   higher = settles quickly (less wobble), lower = jiggles longer
    stiffness: 170,
    damping: 17,
    dragStiffnessBoost: 1.7,   // extra stiffness while dragging so it doesn't feel laggy

    // Jelly stretch: the menu squishes along the direction it moves.
    stretch: 0.00009,          // how much stretch per px/second of speed (0 = no stretch)
    maxStretch: 0.24,          // upper limit so it never looks broken

    // Magnet: if you drop it within this many pixels of a screen edge, it sticks to that edge.
    // Left/right edges switch the menu to a vertical layout. Set to 0 to turn snapping off.
    snapDistance: 90,
    edgeMargin: 14,            // gap (px) kept between the menu and the screen edge

    arrowStep: 24,             // keyboard: px moved per arrow press (Shift = 4x)
    rememberPosition: true,    // save where the user left it (localStorage)
    storageKey: 'lurelock-dock-v1',
    hintSeconds: 7             // how long the "drag me" tip shows on a first visit
  },

  // ---------- Scroll animations (AOS) ----------
  aos: {
    duration: 800,   // ms
    offset: 80,      // px before an element enters the screen
    once: true,      // true = animate only the first time; false = every time
    easing: 'ease-out-cubic'
  },

};

/* ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Scroll animations ----------
  // If the AOS library itself failed to load (e.g. offline), reveal everything instead of leaving it hidden.
  const root = document.documentElement;
  root.classList.remove('no-js');
  if (window.AOS) AOS.init({ ...CONFIG.aos, disable: reduceMotion });
  else root.classList.add('no-aos');

  // ---------- Footer year ----------
  const yearEl = $('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initDock();
  initActiveLinks();
  initTransitions();

  /* =================================================================
     DRAGGABLE "WATER" MENU
     How it works, in plain words:
       1. The menu isn't moved directly. We move an invisible TARGET point
          (where your finger/mouse is).
       2. Every animation frame the menu is pulled toward the target by a
          SPRING (stiffness) that is slowed by DAMPING. That produces the
          floaty, slightly wobbly water movement.
       3. We measure how fast it's moving and squash/stretch it along that
          direction ("jelly" look).
       4. On drop, it magnetically snaps to a nearby edge, saves its
          position, and a ripple ring appears.
     ================================================================= */
  function initDock() {
    const cfg = CONFIG.dock;
    const dock = $('dock');
    const grip = $('dockGrip');
    const ripple = $('ripple');
    if (!dock || !grip) return;

    // s = live state of the animation
    const s = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, k: cfg.stiffness, dragging: false, raf: 0, last: 0 };
    const grab = { dx: 0, dy: 0 };          // where on the menu you grabbed it
    let anchor = { fx: 0.5, fy: 0, orient: 'h' }; // saved as fractions so it survives window resizes

    // ---------- helpers ----------
    const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), Math.max(lo, hi));
    function bounds() {
      const m = cfg.edgeMargin;
      return { minX: m, minY: m, maxX: window.innerWidth - dock.offsetWidth - m, maxY: window.innerHeight - dock.offsetHeight - m };
    }
    const frac = (v, lo, hi) => (hi - lo <= 0 ? 0 : (v - lo) / (hi - lo));

    function setOrient(o) { anchor.orient = o; dock.dataset.orient = o; }

    function updateAnchorFromTarget() {
      const b = bounds();
      anchor.fx = clamp(frac(s.tx, b.minX, b.maxX), 0, 1);
      anchor.fy = clamp(frac(s.ty, b.minY, b.maxY), 0, 1);
    }

    function placeFromAnchor(immediate) {
      const b = bounds();
      s.tx = b.minX + anchor.fx * (b.maxX - b.minX);
      s.ty = b.minY + anchor.fy * (b.maxY - b.minY);
      if (immediate) { s.x = s.tx; s.y = s.ty; s.vx = s.vy = 0; render(); } else kick();
    }

    function save() {
      if (!cfg.rememberPosition) return;
      try { localStorage.setItem(cfg.storageKey, JSON.stringify(anchor)); } catch (e) {}
    }

    // ---------- starting position ----------
    const presets = {
      'top-center':    { fx: 0.5, fy: 0,   orient: 'h' },
      'bottom-center': { fx: 0.5, fy: 1,   orient: 'h' },
      'top-left':      { fx: 0,   fy: 0,   orient: 'h' },
      'top-right':     { fx: 1,   fy: 0,   orient: 'h' },
      'bottom-left':   { fx: 0,   fy: 1,   orient: 'h' },
      'bottom-right':  { fx: 1,   fy: 1,   orient: 'h' },
      'left-middle':   { fx: 0,   fy: 0.5, orient: 'v' },
      'right-middle':  { fx: 1,   fy: 0.5, orient: 'v' }
    };
    let saved = null;
    if (cfg.rememberPosition) {
      try { saved = JSON.parse(localStorage.getItem(cfg.storageKey)); } catch (e) {}
    }
    const isSaved = saved && typeof saved.fx === 'number' && typeof saved.fy === 'number';
    anchor = isSaved ? saved : { ...(presets[cfg.startPosition] || presets['top-center']) };
    setOrient(anchor.orient === 'v' ? 'v' : 'h');
    placeFromAnchor(true);
    dock.classList.add('ready');

    // First-time visitors get a pulsing handle + a small "drag me" tip
    let seen = false;
    try { seen = !!localStorage.getItem(cfg.storageKey + '-seen'); } catch (e) {}
    if (!isSaved && !seen && !reduceMotion) {
      try { localStorage.setItem(cfg.storageKey + '-seen', '1'); } catch (e) {}
      dock.classList.add('hint');
      setTimeout(() => dock.classList.remove('hint'), cfg.hintSeconds * 1000);
    }

    // ---------- drawing ----------
    function render() {
      const speed = Math.hypot(s.vx, s.vy);
      const st = reduceMotion ? 0 : Math.min(speed * cfg.stretch, cfg.maxStretch);
      const ang = Math.atan2(s.vy, s.vx);
      // move → rotate to the travel direction → squash/stretch → rotate back
      dock.style.transform =
        `translate3d(${s.x}px, ${s.y}px, 0) rotate(${ang}rad) scale(${1 + st}, ${1 - st * 0.6}) rotate(${-ang}rad)`;
    }

    // ---------- the spring loop ----------
    function tick(now) {
      const dt = Math.min((now - s.last) / 1000, 1 / 30);
      s.last = now;
      s.vx += (s.k * (s.tx - s.x) - cfg.damping * s.vx) * dt;
      s.vy += (s.k * (s.ty - s.y) - cfg.damping * s.vy) * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      render();

      const settled = !s.dragging &&
        Math.abs(s.tx - s.x) < 0.1 && Math.abs(s.ty - s.y) < 0.1 && Math.hypot(s.vx, s.vy) < 2;
      if (settled) { s.x = s.tx; s.y = s.ty; s.vx = s.vy = 0; render(); s.raf = 0; return; }
      s.raf = requestAnimationFrame(tick);
    }
    function kick() {
      if (reduceMotion) { s.x = s.tx; s.y = s.ty; s.vx = s.vy = 0; render(); return; }
      if (!s.raf) { s.last = performance.now(); s.raf = requestAnimationFrame(tick); }
    }

    // ---------- dragging (mouse, touch and pen all use Pointer Events) ----------
    grip.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      grip.setPointerCapture(e.pointerId);
      s.dragging = true;
      s.k = cfg.stiffness * cfg.dragStiffnessBoost;
      grab.dx = e.clientX - s.x;
      grab.dy = e.clientY - s.y;
      dock.classList.add('dragging');
      dock.classList.remove('hint');
      kick();
    });

    grip.addEventListener('pointermove', e => {
      if (!s.dragging) return;
      const b = bounds();
      s.tx = clamp(e.clientX - grab.dx, b.minX, b.maxX);
      s.ty = clamp(e.clientY - grab.dy, b.minY, b.maxY);
      kick();
    });

    function endDrag() {
      if (!s.dragging) return;
      s.dragging = false;
      s.k = cfg.stiffness;
      dock.classList.remove('dragging');
      drop();
    }
    grip.addEventListener('pointerup', endDrag);
    grip.addEventListener('pointercancel', endDrag);

    // ---------- drop: snap to the nearest edge (if close enough) ----------
    function drop() {
      let b = bounds();
      const dl = s.tx - b.minX, dr = b.maxX - s.tx, dtop = s.ty - b.minY, dbot = b.maxY - s.ty;
      const nearest = Math.min(dl, dr, dtop, dbot);

      if (cfg.snapDistance > 0 && nearest <= cfg.snapDistance) {
        const wantV = nearest === dl || nearest === dr;   // left/right edge → vertical menu
        setOrient(wantV ? 'v' : 'h');
        b = bounds();                                     // size changed, measure again
        if (nearest === dl)   s.tx = b.minX;
        else if (nearest === dr)   s.tx = b.maxX;
        else if (nearest === dtop) s.ty = b.minY;
        else                       s.ty = b.maxY;
        s.tx = clamp(s.tx, b.minX, b.maxX);
        s.ty = clamp(s.ty, b.minY, b.maxY);
      }

      updateAnchorFromTarget();
      save();
      kick();
      setTimeout(() => splash(s.tx + dock.offsetWidth / 2, s.ty + dock.offsetHeight / 2), 140);
    }

    function splash(x, y) {
      if (!ripple || reduceMotion) return;
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.remove('go');
      void ripple.offsetWidth;          // restart the CSS animation
      ripple.classList.add('go');
    }

    // ---------- keyboard: focus the handle, then use arrows ----------
    grip.addEventListener('keydown', e => {
      const step = cfg.arrowStep * (e.shiftKey ? 4 : 1);
      const b = bounds();
      let handled = true;
      if (e.key === 'ArrowLeft')  s.tx = clamp(s.tx - step, b.minX, b.maxX);
      else if (e.key === 'ArrowRight') s.tx = clamp(s.tx + step, b.minX, b.maxX);
      else if (e.key === 'ArrowUp')    s.ty = clamp(s.ty - step, b.minY, b.maxY);
      else if (e.key === 'ArrowDown')  s.ty = clamp(s.ty + step, b.minY, b.maxY);
      else if (e.key === 'Home') {      // reset to the start position
        anchor = { ...(presets[cfg.startPosition] || presets['top-center']) };
        setOrient(anchor.orient);
        placeFromAnchor(false);
        save();
        return e.preventDefault();
      } else handled = false;
      if (!handled) return;
      e.preventDefault();
      updateAnchorFromTarget();
      save();
      kick();
    });

    // ---------- keep it on screen when the window changes size ----------
    window.addEventListener('resize', () => { if (!s.dragging) placeFromAnchor(true); });
    window.addEventListener('load', () => placeFromAnchor(true));        // after fonts load, sizes change
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => { if (!s.dragging) placeFromAnchor(true); }).observe(dock);
    }
  }

  /* =================================================================
     Highlight the menu item for the page you're on.
     Each page sets <body data-page="spot"> and each menu link has
     data-target="spot". When they match, the link lights up.
     ================================================================= */
  function initActiveLinks() {
    const page = document.body.dataset.page;
    document.querySelectorAll('.dock-link').forEach(a =>
      a.classList.toggle('active', a.dataset.target === page));
  }

  /* =================================================================
     Soft fade between pages (so moving between pages feels like one site)
     ================================================================= */
  function initTransitions() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (a.target === '_blank' || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.protocol !== location.protocol || url.host !== location.host) return; // external link
      if (url.pathname === location.pathname) return;                                  // same page (#anchors)
      if (reduceMotion) return;
      e.preventDefault();
      document.body.classList.add('leaving');
      setTimeout(() => { location.href = a.href; }, 220);
    });
    // coming back with the browser's Back button: make sure the page isn't left faded out
    window.addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('leaving'); });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const triggerBtn = document.getElementById("openInfographicTrigger");
  const modal = document.getElementById("infoModal");
  const closeModalBtn = document.getElementById("closeInfoModal");
  const activeImg = document.getElementById("activeInfographicImg");
  const slideCounter = document.getElementById("slideCounter");
  const prevBtn = document.getElementById("prevSlideBtn");
  const nextBtn = document.getElementById("nextSlideBtn");
  const setTabs = document.querySelectorAll(".set-tab");

  const sets = {
    set1: { folder: "infographics/set1", count: 9, ext: "png" },
    set2: { folder: "infographics/set2", count: 7, ext: "png" },
    set3: { folder: "infographics/set3", count: 7, ext: "jpg" }
  };

  let currentSet = "set1";
  let currentSlide = 1;

  function updateSlide() {
    const setInfo = sets[currentSet];
    activeImg.src = `${setInfo.folder}/${currentSlide}.${setInfo.ext}`;
    slideCounter.textContent = `${currentSlide} / ${setInfo.count}`;
    setTabs.forEach(tab => {
      tab.classList.toggle("active", tab.dataset.set === currentSet);
    });
  }

  if (triggerBtn) {
    triggerBtn.addEventListener("click", (e) => {
      e.preventDefault();
      currentSet = "set1";
      currentSlide = 1;
      updateSlide();
      modal.style.display = "flex";
    });
  }

  prevBtn.addEventListener("click", () => {
    const total = sets[currentSet].count;
    currentSlide = currentSlide > 1 ? currentSlide - 1 : total;
    updateSlide();
  });

  nextBtn.addEventListener("click", () => {
    const total = sets[currentSet].count;
    currentSlide = currentSlide < total ? currentSlide + 1 : 1;
    updateSlide();
  });

  setTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      currentSet = tab.dataset.set;
      currentSlide = 1;
      updateSlide();
    });
  });

  closeModalBtn.addEventListener("click", () => modal.style.display = "none");
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  document.addEventListener("keydown", (e) => {
    if (modal.style.display !== "flex") return;
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "ArrowRight") nextBtn.click();
    if (e.key === "Escape") modal.style.display = "none";
  });
});
