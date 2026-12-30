/* ============================================================
   js/interactions.js — Loader, Typing Effect, Parallax,
   Scroll Reveals, SVG Timeline Draw, Magnetic Buttons,
   3D Tilt, Active Nav Spy & Responsive Mobile Menu
   ============================================================ */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* ---------- 1. Elegant Loading Screen ---------- */
  const loader = document.getElementById('cosmic-loader');
  const loaderStatus = document.getElementById('loader-status');

  function finishLoading() {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    if (loader) {
      loader.classList.add('is-hidden');
      setTimeout(() => {
        loader.style.display = 'none';
      }, 900);
    }
  }

  if (prefersReducedMotion) {
    finishLoading();
  } else {
    setTimeout(() => {
      if (loaderStatus) loaderStatus.textContent = 'Entering Shaine’s orbit…';
    }, 620);

    const minDelay = new Promise((resolve) => setTimeout(resolve, 1180));
    const pageReady =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));

    /* Never trap visitors longer than 2.4s */
    const maxCap = new Promise((resolve) => setTimeout(resolve, 2400));

    Promise.race([Promise.all([minDelay, pageReady]), maxCap]).then(finishLoading);
  }

  /* ---------- 2. Animated Typing Role Cycle ---------- */
  const typingEl = document.getElementById('typing-text');
  const roles = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.roles) || [
    'IT Student',
    'Aspiring Software Developer',
    'Creative Thinker',
    'Problem Solver',
    'Lifelong Learner'
  ];

  if (typingEl && !prefersReducedMotion) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let isDeleting = false;

    function typeTick() {
      const currentRole = roles[roleIdx];

      if (!isDeleting) {
        charIdx++;
        typingEl.textContent = currentRole.slice(0, charIdx);
        if (charIdx === currentRole.length) {
          isDeleting = true;
          setTimeout(typeTick, 1800);
          return;
        }
        setTimeout(typeTick, 68 + Math.random() * 42);
      } else {
        charIdx--;
        typingEl.textContent = currentRole.slice(0, charIdx);
        if (charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(typeTick, 360);
          return;
        }
        setTimeout(typeTick, 36);
      }
    }

    setTimeout(() => {
      isDeleting = true;
      typeTick();
    }, 2400);
  }

  /* ---------- 3. Scroll-Triggered Reveal Observer ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  window.registerRevealElements = function (root = document) {
    root.querySelectorAll('.reveal').forEach((el) => {
      if (prefersReducedMotion) {
        el.classList.add('is-revealed');
      } else if (!el.classList.contains('is-revealed')) {
        revealObserver.observe(el);
      }
    });
  };

  window.registerRevealElements();

  /* ---------- 4. Header Scroll State, Parallax & Timeline Draw ---------- */
  const header = document.getElementById('site-header');
  const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]'));
  const timelineStage = document.getElementById('timeline-stage');
  const timelinePath = document.getElementById('timeline-path-active');
  let timelineLength = 0;

  if (timelinePath && typeof timelinePath.getTotalLength === 'function') {
    timelineLength = timelinePath.getTotalLength();
    timelinePath.style.strokeDasharray = `${timelineLength}`;
    timelinePath.style.strokeDashoffset = prefersReducedMotion ? '0' : `${timelineLength}`;
  }

  let ticking = false;
  function onScrollFrame() {
    const scrollY = window.scrollY || 0;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 40);
    }

    if (!prefersReducedMotion) {
      parallaxItems.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0');
        const offset = scrollY * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });

      /* Scroll-linked constellation spine drawing */
      if (timelineStage && timelinePath && timelineLength > 0) {
        const rect = timelineStage.getBoundingClientRect();
        const vh = window.innerHeight;
        const start = vh * 0.78;
        const progress = (start - rect.top) / (rect.height + vh * 0.2);
        const clamped = Math.max(0, Math.min(1, progress));
        timelinePath.style.strokeDashoffset = `${timelineLength * (1 - clamped)}`;
      }
    }

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );
  onScrollFrame();

  /* ---------- 5. Active Section Navigation Spy & Sliding Indicator ---------- */
  const sections = Array.from(document.querySelectorAll('main .section-band'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const navIndicator = document.getElementById('nav-indicator');
  const chapterDots = Array.from(document.querySelectorAll('.chapter-dot'));
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));

  function moveNavIndicator(activeLink) {
    if (!navIndicator) return;
    if (!activeLink) {
      navIndicator.style.opacity = '0';
      return;
    }
    const navRect = activeLink.parentElement.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translate3d(${linkRect.left - navRect.left}px, 0, 0)`;
    navIndicator.style.opacity = '1';
  }

  function setActiveSection(sectionId) {
    let matchedNav = null;
    navLinks.forEach((link) => {
      const isMatch = link.dataset.section === sectionId;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) matchedNav = link;
    });
    moveNavIndicator(matchedNav);

    chapterDots.forEach((dot) => {
      dot.classList.toggle('is-active', dot.dataset.section === sectionId);
    });

    mobileLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${sectionId}`);
    });
  }

  function updateActiveSectionFromScroll() {
    const marker = window.innerHeight * 0.36;
    let currentId = sections[0] ? sections[0].id : null;
    for (let i = 0; i < sections.length; i++) {
      const rect = sections[i].getBoundingClientRect();
      if (rect.top <= marker) {
        currentId = sections[i].id;
      }
    }
    if (currentId) {
      setActiveSection(currentId);
    }
  }

  let spyTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!spyTicking) {
        spyTicking = true;
        requestAnimationFrame(() => {
          updateActiveSectionFromScroll();
          spyTicking = false;
        });
      }
    },
    { passive: true }
  );
  updateActiveSectionFromScroll();
  window.addEventListener('resize', () => {
    const active = document.querySelector('.nav-link.is-active');
    moveNavIndicator(active);
  });

  /* ---------- 6. Magnetic Buttons & 3D Tilt Effects ---------- */
  window.bindMotionControls = function (root = document) {
    if (!hasFinePointer || prefersReducedMotion) return;

    root.querySelectorAll('.magnetic').forEach((btn) => {
      if (btn.dataset.magneticBound) return;
      btn.dataset.magneticBound = 'true';
      const strength = parseFloat(btn.dataset.magneticStrength || '0.24');

      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * strength;
        const y = (e.clientY - rect.top - rect.height / 2) * strength;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });

    root.querySelectorAll('.tilt-card').forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = 'true';
      const maxTilt = parseFloat(card.dataset.tiltMax || '7');

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotateY = (px - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - py) * maxTilt * 2;
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
        card.style.transform = '';
        setTimeout(() => {
          card.style.transition = '';
        }, 620);
      });
    });
  };

  window.bindMotionControls();

  /* ---------- 7. Responsive Mobile Menu ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  function toggleMobileMenu(forceState) {
    if (!menuToggle || !mobileMenu) return;
    const isOpen = typeof forceState === 'boolean' ? forceState : !mobileMenu.classList.contains('is-open');
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.classList.toggle('is-open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => toggleMobileMenu());
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        toggleMobileMenu(false);
      }
    });
  }
})();
