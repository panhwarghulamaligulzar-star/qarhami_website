/**
 * ============================================================
 * PARTICLES BACKGROUND - TrackPro GPS Solutions
 *
 * File: js/particles.js
 * Purpose: Canvas-based animated particle network effect
 *          for the hero section background. Draws connected
 *          dots that respond to mouse movement.
 *          Pure vanilla JS implementation — no external lib
 *          required. Falls back cleanly if canvas unsupported.
 * ============================================================
 */

'use strict';

(function () {

  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  /* ===== CONFIG ===== */
  const CONFIG = {
    count:          80,       // number of particles
    maxDistance:    130,      // max distance to draw connection line
    speed:          0.4,      // particle speed
    minRadius:      1.5,      // min dot radius
    maxRadius:      3.5,      // max dot radius
    mouseRadius:    160,      // radius of mouse influence
    color:          [0, 102, 255],    // RGB primary blue
    colorAlt:       [0, 200, 150],    // RGB secondary green
    lineOpacity:    0.18,
    dotOpacity:     0.60,
    respawn:        true,     // respawn particles that go offscreen
  };

  /* ===== STATE ===== */
  let particles = [];
  let mouse     = { x: -9999, y: -9999 };
  let animId    = null;
  let W, H;

  /* ===== RESIZE ===== */
  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  /* ===== PARTICLE CLASS ===== */
  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x  = initial ? Math.random() * W : (Math.random() > 0.5 ? -5 : W + 5);
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * CONFIG.speed * 2;
      this.vy = (Math.random() - 0.5) * CONFIG.speed * 2;
      // Ensure minimum velocity
      if (Math.abs(this.vx) < 0.1) this.vx = 0.1 * Math.sign(this.vx || 1);
      if (Math.abs(this.vy) < 0.1) this.vy = 0.1 * Math.sign(this.vy || 1);
      this.r  = CONFIG.minRadius + Math.random() * (CONFIG.maxRadius - CONFIG.minRadius);
      // Mix color slightly
      this.isAlt = Math.random() > 0.75;
    }

    update() {
      // Mouse repulsion
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < CONFIG.mouseRadius) {
        const force = (CONFIG.mouseRadius - dist) / CONFIG.mouseRadius;
        this.vx += (dx / dist) * force * 0.8;
        this.vy += (dy / dist) * force * 0.8;
      }

      // Dampen velocity
      this.vx *= 0.98;
      this.vy *= 0.98;

      // Clamp speed
      const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
      if (speed > CONFIG.speed * 3) {
        this.vx = (this.vx / speed) * CONFIG.speed * 3;
        this.vy = (this.vy / speed) * CONFIG.speed * 3;
      }

      this.x += this.vx;
      this.y += this.vy;

      // Wrap around edges
      if (this.x < -20) this.x = W + 20;
      if (this.x > W + 20) this.x = -20;
      if (this.y < -20) this.y = H + 20;
      if (this.y > H + 20) this.y = -20;
    }

    draw() {
      const [r, g, b] = this.isAlt ? CONFIG.colorAlt : CONFIG.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${CONFIG.dotOpacity})`;
      ctx.fill();
    }
  }

  /* ===== INIT PARTICLES ===== */
  function initParticles() {
    particles = Array.from({ length: CONFIG.count }, () => new Particle());
  }

  /* ===== DRAW CONNECTIONS ===== */
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.maxDistance) {
          const opacity = (1 - dist / CONFIG.maxDistance) * CONFIG.lineOpacity;
          const [r, g, b2] = CONFIG.color;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${r},${g},${b2},${opacity})`;
          ctx.lineWidth   = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  /* ===== ANIMATION LOOP ===== */
  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    animId = requestAnimationFrame(animate);
  }

  /* ===== EVENTS ===== */
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  const resizeObserver = new ResizeObserver(() => {
    resize();
    initParticles();
  });
  resizeObserver.observe(canvas);

  /* ===== VISIBILITY API — pause when tab hidden ===== */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animId);
    } else {
      animate();
    }
  });

  /* ===== REDUCED MOTION — skip canvas ===== */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }

  /* ===== START ===== */
  resize();
  initParticles();
  animate();

})();
