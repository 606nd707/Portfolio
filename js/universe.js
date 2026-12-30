/* ============================================================
   js/universe.js — Animated Starfield, Galaxy Particles,
   Shooting Stars, Ambient Lighting & Custom Glowing Cursor
   ============================================================ */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* ---------- Universe Starfield & Interactive Particles ---------- */
  const canvas = document.getElementById('universe-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = 1;

    let stars = [];
    let particles = [];
    let meteors = [];
    let nextMeteorTimer = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false
    };

    const starPalette = ['#ffffff', '#e8e2ff', '#c8b6ff', '#b8dbff', '#6ec6ff'];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedUniverse();
    }

    function seedUniverse() {
      const area = width * height;
      const starCount = Math.min(Math.max(Math.floor(area / 6200), 110), 260);
      const particleCount = Math.min(Math.max(Math.floor(area / 28000), 26), 60);

      stars = Array.from({ length: starCount }, () => {
        const depth = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.55 + depth * 1.65,
          baseAlpha: 0.25 + depth * 0.65,
          twinkleSpeed: 0.6 + Math.random() * 1.9,
          twinklePhase: Math.random() * Math.PI * 2,
          depth,
          color: starPalette[Math.floor(Math.random() * starPalette.length)]
        };
      });

      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: 1.1 + Math.random() * 1.8,
        alpha: 0.3 + Math.random() * 0.45,
        color: Math.random() > 0.35 ? '200, 182, 255' : '110, 198, 255'
      }));
    }

    function spawnMeteor() {
      const startX = width * (0.2 + Math.random() * 0.78);
      const startY = -20;
      const angle = Math.PI * (0.68 + Math.random() * 0.14);
      const speed = 7 + Math.random() * 5;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 90 + Math.random() * 110,
        life: 1,
        decay: 0.012 + Math.random() * 0.01
      });
    }

    function renderFrame(time) {
      ctx.clearRect(0, 0, width, height);

      const scrollOffset = window.scrollY || 0;

      /* Subtle galactic core mist painted on canvas */
      const gx = width * 0.52;
      const gy = height * 0.32 - (scrollOffset * 0.04) % (height * 0.6);
      const galaxyGrad = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(width, height) * 0.62);
      galaxyGrad.addColorStop(0, 'rgba(130, 88, 224, 0.08)');
      galaxyGrad.addColorStop(0.42, 'rgba(72, 108, 210, 0.04)');
      galaxyGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = galaxyGrad;
      ctx.fillRect(0, 0, width, height);

      /* Twinkling depth-layered starfield */
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReducedMotion
          ? 1
          : 0.62 + 0.38 * Math.sin(time * 0.001 * s.twinkleSpeed + s.twinklePhase);
        const parallaxY = (s.y - scrollOffset * (0.04 + s.depth * 0.12)) % height;
        const drawY = parallaxY < 0 ? parallaxY + height : parallaxY;

        ctx.globalAlpha = s.baseAlpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, drawY, s.radius, 0, Math.PI * 2);
        ctx.fill();

        /* Soft cross-flare for brightest distant stars */
        if (s.radius > 1.85 && twinkle > 0.82) {
          ctx.globalAlpha = (twinkle - 0.8) * 1.4;
          ctx.fillRect(s.x - 5, drawY - 0.4, 10, 0.8);
          ctx.fillRect(s.x - 0.4, drawY - 5, 0.8, 10);
        }
      }

      /* Mouse-reactive floating stardust particles */
      const influenceRadius = 175;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < influenceRadius) {
              const force = (1 - dist / influenceRadius) * 0.85;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = `rgb(${p.color})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        /* Delicate constellation threads between nearby particles */
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = dx * dx + dy * dy;
          if (dist < 130 * 130) {
            const lineAlpha = (1 - Math.sqrt(dist) / 130) * 0.14;
            ctx.globalAlpha = lineAlpha;
            ctx.strokeStyle = 'rgba(200, 182, 255, 0.9)';
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        /* Luminous tether to pointer */
        if (pointer.active && !prefersReducedMotion) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            ctx.globalAlpha = (1 - dist / 150) * 0.24;
            ctx.strokeStyle = 'rgba(110, 198, 255, 0.9)';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      /* Shooting stars / meteors */
      if (!prefersReducedMotion) {
        if (time > nextMeteorTimer) {
          spawnMeteor();
          nextMeteorTimer = time + 3600 + Math.random() * 5200;
        }

        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life -= m.decay;

          if (m.life <= 0 || m.y > height + 100) {
            meteors.splice(i, 1);
            continue;
          }

          const mag = Math.hypot(m.vx, m.vy);
          const tailX = m.x - (m.vx / mag) * m.length;
          const tailY = m.y - (m.vy / mag) * m.length;

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${m.life * 0.92})`);
          grad.addColorStop(0.35, `rgba(200, 182, 255, ${m.life * 0.48})`);
          grad.addColorStop(1, 'rgba(110, 198, 255, 0)');

          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        requestAnimationFrame(renderFrame);
      }
    }

    resize();
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 160);
    });

    window.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
          pointer.active = true;
        }
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      pointer.active = false;
    });

    requestAnimationFrame(renderFrame);
  }

  /* ---------- Custom Glowing Cursor, Particle Trail & Ambient Spotlight ---------- */
  if (hasFinePointer && !prefersReducedMotion) {
    const orb = document.getElementById('cursor-orb');
    const ring = document.getElementById('cursor-ring');
    const spotlight = document.getElementById('ambient-spotlight');
    const trailCanvas = document.getElementById('cursor-trail-canvas');

    if (orb && ring && trailCanvas) {
      document.body.classList.add('has-custom-cursor');
      const tCtx = trailCanvas.getContext('2d');
      let tWidth = 0;
      let tHeight = 0;
      let trailParticles = [];

      const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      const ringPos = { x: mouse.x, y: mouse.y };
      const spotPos = { x: mouse.x, y: mouse.y };
      let cursorVisible = false;
      let lastTrailX = mouse.x;
      let lastTrailY = mouse.y;

      function resizeTrail() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        tWidth = window.innerWidth;
        tHeight = window.innerHeight;
        trailCanvas.width = Math.floor(tWidth * dpr);
        trailCanvas.height = Math.floor(tHeight * dpr);
        trailCanvas.style.width = `${tWidth}px`;
        trailCanvas.style.height = `${tHeight}px`;
        tCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      resizeTrail();
      window.addEventListener('resize', resizeTrail);

      window.addEventListener(
        'pointermove',
        (e) => {
          if (e.pointerType !== 'mouse') return;
          mouse.x = e.clientX;
          mouse.y = e.clientY;

          if (!cursorVisible) {
            cursorVisible = true;
            orb.classList.add('is-active');
            ring.classList.add('is-active');
            if (spotlight) spotlight.classList.add('is-visible');
            ringPos.x = mouse.x;
            ringPos.y = mouse.y;
            spotPos.x = mouse.x;
            spotPos.y = mouse.y;
          }

          /* Spawn stardust particles along cursor path */
          const moved = Math.hypot(mouse.x - lastTrailX, mouse.y - lastTrailY);
          if (moved > 5) {
            lastTrailX = mouse.x;
            lastTrailY = mouse.y;
            trailParticles.push({
              x: mouse.x + (Math.random() - 0.5) * 6,
              y: mouse.y + (Math.random() - 0.5) * 6,
              vx: (Math.random() - 0.5) * 0.55,
              vy: (Math.random() - 0.5) * 0.55 - 0.2,
              radius: 1.4 + Math.random() * 2.2,
              life: 1,
              color: Math.random() > 0.4 ? '200, 182, 255' : '110, 198, 255'
            });
            if (trailParticles.length > 48) {
              trailParticles.shift();
            }
          }
        },
        { passive: true }
      );

      document.addEventListener('mouseleave', () => {
        cursorVisible = false;
        orb.classList.remove('is-active');
        ring.classList.remove('is-active');
        if (spotlight) spotlight.classList.remove('is-visible');
      });

      /* Expand ring when hovering interactive elements */
      const interactiveSelector = 'a, button, [role="tab"], [role="button"], .tilt-card';
      document.addEventListener('mouseover', (e) => {
        if (e.target.closest(interactiveSelector)) {
          ring.classList.add('is-hovering');
        }
      });
      document.addEventListener('mouseout', (e) => {
        if (e.target.closest(interactiveSelector)) {
          ring.classList.remove('is-hovering');
        }
      });

      function animateCursor() {
        ringPos.x += (mouse.x - ringPos.x) * 0.16;
        ringPos.y += (mouse.y - ringPos.y) * 0.16;
        spotPos.x += (mouse.x - spotPos.x) * 0.08;
        spotPos.y += (mouse.y - spotPos.y) * 0.08;

        orb.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
        ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
        if (spotlight) {
          spotlight.style.transform = `translate3d(${spotPos.x}px, ${spotPos.y}px, 0)`;
        }

        tCtx.clearRect(0, 0, tWidth, tHeight);
        for (let i = trailParticles.length - 1; i >= 0; i--) {
          const p = trailParticles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.032;
          p.radius *= 0.975;

          if (p.life <= 0) {
            trailParticles.splice(i, 1);
            continue;
          }

          tCtx.globalAlpha = p.life * 0.72;
          tCtx.fillStyle = `rgba(${p.color}, 1)`;
          tCtx.beginPath();
          tCtx.arc(p.x, p.y, Math.max(0.4, p.radius), 0, Math.PI * 2);
          tCtx.fill();
        }
        tCtx.globalAlpha = 1;

        requestAnimationFrame(animateCursor);
      }

      requestAnimationFrame(animateCursor);
    }
  }
})();
