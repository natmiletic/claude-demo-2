/* ====================================================
   CLIO WEBSITES — script.js
   Vapor Clinic · All animations & interactions
   ==================================================== */

document.addEventListener('DOMContentLoaded', function () {

  // Register GSAP plugin once globally
  gsap.registerPlugin(ScrollTrigger);

  initNavbar();
  initHeroAnimations();
  initFeatureSectionReveal();
  initShuffler();
  initTypewriter();
  initScheduler();
  initPhilosophySection();
  initProtocolSection();
  initCanvas1();
  initCanvas2();
  initEKG();
  initPricingAnimations();

});


// =============================================================
// === NAVBAR LOGIC ============================================
// =============================================================
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hero      = document.getElementById('hero');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  // Morph navbar when hero leaves viewport
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          navbar.classList.add('navbar-scrolled');
        } else {
          navbar.classList.remove('navbar-scrolled');
        }
      });
    },
    { threshold: 0.05 }
  );
  observer.observe(hero);

  // Hamburger toggle
  hamburger.addEventListener('click', function () {
    this.classList.toggle('open');
    mobileMenu.classList.toggle('hidden');
  });

  // Close menu when a link is tapped
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.add('hidden');
    });
  });
}


// =============================================================
// === HERO ANIMATIONS =========================================
// =============================================================
function initHeroAnimations() {
  const elements = document.querySelectorAll('[data-hero-animate]');

  gsap.from(elements, {
    y:        40,
    opacity:  0,
    duration: 1.2,
    ease:     'power3.out',
    stagger:  0.1,
    delay:    0.2,
  });
}


// =============================================================
// === FEATURES SECTION REVEAL =================================
// =============================================================
function initFeatureSectionReveal() {
  // Section header
  gsap.from('.feature-reveal', {
    y:       28,
    opacity: 0,
    duration: 0.9,
    ease:     'power3.out',
    stagger:  0.1,
    scrollTrigger: {
      trigger: '#features',
      start:   'top 72%',
    },
  });

  // Cards
  gsap.from('.feature-card-reveal', {
    y:        50,
    opacity:  0,
    duration: 1,
    ease:     'power3.out',
    stagger:  0.15,
    scrollTrigger: {
      trigger: '#features',
      start:   'top 62%',
    },
  });
}


// =============================================================
// === SHUFFLER — Card 1 (Speed) ===============================
// =============================================================
function initShuffler() {
  const cards = [
    document.getElementById('sc-0'),
    document.getElementById('sc-1'),
    document.getElementById('sc-2'),
  ];

  // order[i] = card index that sits at position i
  let order = [0, 1, 2];

  function applyPositions() {
    order.forEach((cardIdx, posIdx) => {
      const card = cards[cardIdx];
      card.classList.remove('pos-0', 'pos-1', 'pos-2');
      card.classList.add(`pos-${posIdx}`);
    });
  }

  applyPositions();

  setInterval(() => {
    // Move front card to back
    const front = order.shift();
    order.push(front);
    applyPositions();
  }, 3000);
}


// =============================================================
// === TYPEWRITER — Card 2 (Precision) =========================
// =============================================================
function initTypewriter() {
  const messages = [
    '> pixel_density: 1:1 exact\n> code_quality: A+\n> load_time: 0.8s\n> lighthouse: 98/100',
    '> accessibility: WCAG AA\n> seo_score: 97/100\n> mobile: optimized\n> cross_browser: ✓',
    '> animations: active\n> compression: enabled\n> cdn: deployed\n> ssl: valid',
    '> typography: perfect\n> whitespace: intentional\n> hierarchy: clear\n> brand: locked',
  ];

  const el = document.getElementById('typewriter-text');
  let msgIdx   = 0;
  let charIdx  = 0;
  let deleting = false;

  function tick() {
    const msg = messages[msgIdx];

    if (!deleting) {
      // Type forward
      el.textContent = msg.slice(0, charIdx + 1);
      charIdx++;

      if (charIdx >= msg.length) {
        deleting = true;
        setTimeout(tick, 2800);
        return;
      }
    } else {
      // Delete backward
      el.textContent = msg.slice(0, charIdx - 1);
      charIdx--;

      if (charIdx <= 0) {
        deleting = false;
        msgIdx = (msgIdx + 1) % messages.length;
        setTimeout(tick, 400);
        return;
      }
    }

    setTimeout(tick, deleting ? 18 : 32);
  }

  tick();
}


// =============================================================
// === SCHEDULER — Card 3 (Scale) ==============================
// =============================================================
function initScheduler() {
  const container = document.getElementById('scheduler-container');
  const days      = Array.from(document.querySelectorAll('.scheduler-day'));
  const saveBtn   = document.getElementById('scheduler-save-btn');
  const cursor    = document.getElementById('scheduler-cursor');

  // Returns cursor target coords (center of el) relative to container's top-left
  function getPos(el) {
    const cRect = container.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    return {
      x: eRect.left - cRect.left + eRect.width  / 2 - 9,
      y: eRect.top  - cRect.top  + eRect.height / 2 - 9,
    };
  }

  function reset() {
    days.forEach(d => d.classList.remove('active'));
    saveBtn.classList.remove('active');
    gsap.set(cursor, { opacity: 0, x: 0, y: 0, scale: 1 });
  }

  function runSequence() {
    reset();

    // Build timeline
    const tl = gsap.timeline({
      delay: 0.5,
      onComplete: () => setTimeout(runSequence, 3500),
    });

    // Position cursor at Mon (index 1) off-screen
    const pos0 = getPos(days[1]);
    gsap.set(cursor, { x: pos0.x - 40, y: pos0.y, opacity: 0 });

    tl.to(cursor, { x: pos0.x, opacity: 1, duration: 0.4, ease: 'power2.out' });

    // Visit Mon–Fri (indices 1–5)
    [1, 2, 3, 4, 5].forEach(dayIdx => {
      const pos = getPos(days[dayIdx]);
      tl
        .to(cursor, { x: pos.x, y: pos.y, duration: 0.32, ease: 'power2.inOut' })
        .call(() => days[dayIdx].classList.add('active'))
        .to(cursor, { scale: 0.78, duration: 0.08, ease: 'power1.in' })
        .to(cursor, { scale: 1,    duration: 0.14, ease: 'back.out(2.5)' });
    });

    // Move to Save button
    const savePos = getPos(saveBtn);
    tl
      .to(cursor, { x: savePos.x, y: savePos.y, duration: 0.45, ease: 'power2.inOut' })
      .call(() => saveBtn.classList.add('active'))
      .to(cursor, { scale: 0.78, duration: 0.08 })
      .to(cursor, { scale: 1,    duration: 0.14, ease: 'back.out(2.5)' })
      .to(cursor, { opacity: 0,  duration: 0.4,  delay: 0.9 });
  }

  // Start after brief delay so the page is settled
  setTimeout(runSequence, 1800);
}


// =============================================================
// === PHILOSOPHY SECTION ======================================
// =============================================================
function initPhilosophySection() {
  // Parallax on the background image
  gsap.to('#philosophy-bg', {
    y:    -90,
    ease: 'none',
    scrollTrigger: {
      trigger: '#philosophy',
      start:   'top bottom',
      end:     'bottom top',
      scrub:   true,
    },
  });

  // Eyebrow
  gsap.from('.manifesto-eyebrow', {
    y:        20,
    opacity:  0,
    duration: 0.85,
    ease:     'power3.out',
    scrollTrigger: {
      trigger: '#philosophy',
      start:   'top 72%',
    },
  });

  // Lines — staggered fade-up
  gsap.from('.manifesto-line', {
    y:        45,
    opacity:  0,
    duration: 1,
    ease:     'power3.out',
    stagger:  0.22,
    scrollTrigger: {
      trigger: '#philosophy',
      start:   'top 68%',
    },
  });
}


// =============================================================
// === PROTOCOL — STICKY STACKING ==============================
// =============================================================
function initProtocolSection() {
  const proto1 = document.getElementById('proto-1');
  const proto2 = document.getElementById('proto-2');
  const proto3 = document.getElementById('proto-3');

  // Degrade proto-1 as proto-2 enters viewport
  ScrollTrigger.create({
    trigger:  proto2,
    start:    'top bottom',
    end:      'top top',
    scrub:    true,
    onUpdate: self => {
      const p = self.progress;
      gsap.set(proto1, {
        scale:  1 - p * 0.1,
        filter: `blur(${p * 20}px)`,
        opacity: 1 - p * 0.5,
      });
    },
  });

  // Degrade proto-2 as proto-3 enters viewport
  ScrollTrigger.create({
    trigger:  proto3,
    start:    'top bottom',
    end:      'top top',
    scrub:    true,
    onUpdate: self => {
      const p = self.progress;
      gsap.set(proto2, {
        scale:  1 - p * 0.1,
        filter: `blur(${p * 20}px)`,
        opacity: 1 - p * 0.5,
      });
    },
  });
}


// =============================================================
// === CANVAS 1 — Rotating Concentric Circles (Discovery) ======
// =============================================================
function initCanvas1() {
  const canvas = document.getElementById('proto-canvas-1');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const W   = canvas.width;
  const H   = canvas.height;
  const cx  = W / 2;
  const cy  = H / 2;
  let   angle = 0;

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Background tint
    ctx.fillStyle = 'rgba(10, 10, 20, 0.6)';
    ctx.fillRect(0, 0, W, H);

    // Static concentric rings
    for (let r = 18; r < 145; r += 22) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(123, 97, 255, ${0.12 + (r / 145) * 0.18})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Rotating spokes
    const spokeCt = 8;
    for (let i = 0; i < spokeCt; i++) {
      const a = angle + (i * Math.PI * 2 / spokeCt);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * 130, cy + Math.sin(a) * 130);
      ctx.strokeStyle = 'rgba(123, 97, 255, 0.18)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Outer dashed ring — counter-rotating
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-angle * 0.6);
    ctx.beginPath();
    ctx.arc(0, 0, 148, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(123, 97, 255, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([8, 6]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Inner spinning triangle
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle * 1.5);
    ctx.beginPath();
    const tr = 26;
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
      i === 0 ? ctx.moveTo(Math.cos(a) * tr, Math.sin(a) * tr)
              : ctx.lineTo(Math.cos(a) * tr, Math.sin(a) * tr);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(123, 97, 255, 0.8)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Centre dot
    ctx.beginPath();
    ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#7B61FF';
    ctx.fill();

    angle += 0.007;
    requestAnimationFrame(draw);
  }

  draw();
}


// =============================================================
// === CANVAS 2 — Scanning Laser Grid (Design) =================
// =============================================================
function initCanvas2() {
  const canvas = document.getElementById('proto-canvas-2');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const W   = canvas.width;
  const H   = canvas.height;
  let   scanX = -30;

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Background
    ctx.fillStyle = 'rgba(10, 10, 20, 0.7)';
    ctx.fillRect(0, 0, W, H);

    // Dot grid
    const spacing = 20;
    for (let x = spacing; x < W; x += spacing) {
      for (let y = spacing; y < H; y += spacing) {
        const dist  = Math.abs(x - scanX);
        const glow  = Math.max(0, 1 - dist / 55);
        const alpha = 0.12 + glow * 0.75;
        const r     = 1.4 + glow * 2.2;

        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = glow > 0.25
          ? `rgba(123, 97, 255, ${alpha})`
          : `rgba(240, 239, 244, ${alpha * 0.28})`;
        ctx.fill();
      }
    }

    // Scanning laser beam
    const gradient = ctx.createLinearGradient(scanX - 35, 0, scanX + 35, 0);
    gradient.addColorStop(0,   'rgba(123, 97, 255, 0)');
    gradient.addColorStop(0.45, 'rgba(123, 97, 255, 0.55)');
    gradient.addColorStop(0.55, 'rgba(123, 97, 255, 0.55)');
    gradient.addColorStop(1,   'rgba(123, 97, 255, 0)');

    ctx.fillStyle = gradient;
    ctx.fillRect(scanX - 35, 0, 70, H);

    // Thin bright core of beam
    const coreGrad = ctx.createLinearGradient(0, 0, 0, H);
    coreGrad.addColorStop(0,   'rgba(200, 180, 255, 0)');
    coreGrad.addColorStop(0.5, 'rgba(200, 180, 255, 0.9)');
    coreGrad.addColorStop(1,   'rgba(200, 180, 255, 0)');
    ctx.fillStyle = coreGrad;
    ctx.fillRect(scanX - 1, 0, 2, H);

    scanX += 1.8;
    if (scanX > W + 35) scanX = -35;

    requestAnimationFrame(draw);
  }

  draw();
}


// =============================================================
// === EKG PATH ANIMATION (Launch) =============================
// =============================================================
function initEKG() {
  const path = document.getElementById('ekg-path');
  if (!path) return;

  const len = path.getTotalLength();
  path.style.strokeDasharray  = len;
  path.style.strokeDashoffset = len;

  gsap.to(path, {
    strokeDashoffset: 0,
    duration:  2.2,
    ease:      'none',
    repeat:    -1,
    repeatDelay: 1.2,
    scrollTrigger: {
      trigger: '#proto-3',
      start:   'top 85%',
    },
  });
}


// =============================================================
// === PRICING SECTION ANIMATIONS ==============================
// =============================================================
function initPricingAnimations() {
  gsap.from('.pricing-reveal', {
    y:        28,
    opacity:  0,
    duration: 0.9,
    ease:     'power3.out',
    stagger:  0.1,
    scrollTrigger: {
      trigger: '#pricing',
      start:   'top 72%',
    },
  });

  gsap.from('.pricing-card-reveal', {
    y:        50,
    opacity:  0,
    duration: 1,
    ease:     'power3.out',
    stagger:  0.15,
    scrollTrigger: {
      trigger: '#pricing',
      start:   'top 62%',
    },
  });
}
