/* ============================================================
   js/sections.js — Dynamic Interactive Sections
   About Traits · Skills Orbit Galaxy · Projects & Modals ·
   Education Timeline · Moodboard Collage & Lightbox · Toast
   ============================================================ */

(function () {
  'use strict';

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast Notification Utility ---------- */
  const toastEl = document.getElementById('cosmic-toast');
  const toastMsg = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = message;
    toastEl.classList.add('is-visible');
    toastEl.setAttribute('aria-hidden', 'false');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 3200);
  }

  /* ---------- Modal Utility ---------- */
  let lastFocusedElement = null;

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const closeTarget = e.target.closest('[data-close-modal]');
    if (closeTarget) {
      closeModal(closeTarget.dataset.closeModal);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.cosmic-modal.is-open').forEach((modal) => {
        closeModal(modal.id);
      });
    }
  });

  /* ---------- 01 · ABOUT ME — Interactive Trait Constellation ---------- */
  const traitButtons = Array.from(document.querySelectorAll('.trait-node'));
  const traitWhisper = document.getElementById('trait-whisper');

  if (traitButtons.length && traitWhisper) {
    function activateTrait(btn) {
      const key = btn.dataset.trait;
      const text = data.traits[key];
      if (!text) return;

      traitButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      traitWhisper.style.opacity = '0';
      traitWhisper.style.transform = 'translateY(6px)';
      setTimeout(() => {
        traitWhisper.textContent = text;
        traitWhisper.style.opacity = '1';
        traitWhisper.style.transform = 'translateY(0)';
      }, 150);
    }

    traitButtons.forEach((btn) => {
      btn.addEventListener('click', () => activateTrait(btn));
      btn.addEventListener('mouseenter', () => activateTrait(btn));
    });
  }

  /* ---------- 02 · SKILLS — Interactive Orbiting Skill Orbs ---------- */
  const skillsUniverse = document.getElementById('skills-universe');
  const orbsLayer = document.getElementById('skill-orbs-layer');
  const linksCanvas = document.getElementById('constellation-lines-canvas');
  const quickStrip = document.getElementById('skill-quick-strip');
  const orbitToggleBtn = document.getElementById('orbit-toggle-btn');
  const orbitToggleLabel = document.getElementById('orbit-toggle-label');

  const inspectorGlow = document.getElementById('inspector-glow');
  const inspectorDomain = document.getElementById('inspector-domain');
  const inspectorGlyph = document.getElementById('inspector-glyph');
  const inspectorTitle = document.getElementById('inspector-title');
  const inspectorDescription = document.getElementById('inspector-description');
  const inspectorFocus = document.getElementById('inspector-focus');
  const inspectorLinks = document.getElementById('inspector-links');

  if (skillsUniverse && orbsLayer && linksCanvas) {
    const lCtx = linksCanvas.getContext('2d');
    const skillMap = new Map(data.skills.map((s) => [s.id, s]));
    const orbEls = new Map();
    const pillEls = new Map();
    const orbPositions = new Map();

    let activeSkillId = data.skills[0].id;
    let isOrbitPaused = prefersReducedMotion;
    let isPointerInsideOrbit = false;
    let orbitTime = 0;
    let lastTimestamp = performance.now();

    /* Build interactive glowing orbs and accessible quick-select pills */
    data.skills.forEach((skill) => {
      const orb = document.createElement('button');
      orb.type = 'button';
      orb.className = 'skill-orb';
      orb.setAttribute('role', 'tab');
      orb.setAttribute('aria-selected', 'false');
      orb.setAttribute('aria-label', `${skill.name} — ${skill.domain}`);
      orb.style.setProperty('--orb-accent', skill.accent);
      orb.style.setProperty('--orb-glow', skill.glow);
      orb.innerHTML = `
        <span class="skill-orb-sphere">${skill.glyph}</span>
        <span class="skill-orb-name">${skill.name}</span>
      `;
      orb.addEventListener('click', () => selectSkill(skill.id));
      orb.addEventListener('mouseenter', () => selectSkill(skill.id));
      orb.addEventListener('focus', () => selectSkill(skill.id));
      orbsLayer.appendChild(orb);
      orbEls.set(skill.id, orb);

      if (quickStrip) {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'skill-pill';
        pill.textContent = skill.name;
        pill.addEventListener('click', () => selectSkill(skill.id));
        quickStrip.appendChild(pill);
        pillEls.set(skill.id, pill);
      }
    });

    function selectSkill(id) {
      const skill = skillMap.get(id);
      if (!skill) return;
      activeSkillId = id;

      orbEls.forEach((el, key) => {
        const isActive = key === id;
        const isLinked = skill.links.includes(key);
        el.classList.toggle('is-active', isActive);
        el.classList.toggle('is-linked', isLinked);
        el.classList.toggle('is-dimmed', !isActive && !isLinked);
        el.setAttribute('aria-selected', String(isActive));
      });

      pillEls.forEach((pill, key) => {
        pill.classList.toggle('is-active', key === id);
      });

      if (inspectorGlow) {
        inspectorGlow.style.background = `radial-gradient(circle, ${skill.glow}, transparent 70%)`;
      }
      if (inspectorDomain) inspectorDomain.textContent = skill.domain;
      if (inspectorGlyph) inspectorGlyph.textContent = skill.glyph;
      if (inspectorTitle) inspectorTitle.textContent = skill.name;
      if (inspectorDescription) inspectorDescription.textContent = skill.description;

      if (inspectorFocus) {
        inspectorFocus.innerHTML = '';
        skill.focus.forEach((item) => {
          const span = document.createElement('span');
          span.className = 'inspector-tag';
          span.textContent = item;
          inspectorFocus.appendChild(span);
        });
      }

      if (inspectorLinks) {
        inspectorLinks.innerHTML = '';
        skill.links.forEach((linkId) => {
          const linked = skillMap.get(linkId);
          if (!linked) return;
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'inspector-link-chip';
          chip.textContent = `✦ ${linked.name}`;
          chip.addEventListener('click', () => selectSkill(linked.id));
          inspectorLinks.appendChild(chip);
        });
      }
    }

    function sizeLinkCanvas() {
      const w = skillsUniverse.clientWidth;
      const h = skillsUniverse.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      linksCanvas.width = Math.max(1, Math.floor(w * dpr));
      linksCanvas.height = Math.max(1, Math.floor(h * dpr));
      lCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const ringSpeeds = { 1: 0.16, 2: -0.1, 3: 0.068 };
    const ringScales = {
      1: { rx: 0.19, ry: 0.18 },
      2: { rx: 0.33, ry: 0.31 },
      3: { rx: 0.46, ry: 0.43 }
    };

    function renderOrbit(now) {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.1);
      lastTimestamp = now;

      if (!isOrbitPaused && !isPointerInsideOrbit && !prefersReducedMotion) {
        orbitTime += dt;
      }

      const w = skillsUniverse.clientWidth;
      const h = skillsUniverse.clientHeight;
      const cx = w / 2;
      const cy = h / 2;

      data.skills.forEach((skill) => {
        const scale = ringScales[skill.orbitRing];
        const speed = ringSpeeds[skill.orbitRing];
        const angleRad = (skill.startAngle * Math.PI) / 180 + orbitTime * speed;
        const x = cx + Math.cos(angleRad) * (w * scale.rx);
        const y = cy + Math.sin(angleRad) * (h * scale.ry);

        orbPositions.set(skill.id, { x, y });
        const el = orbEls.get(skill.id);
        if (el) {
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        }
      });

      /* Draw glowing constellation threads between skills */
      lCtx.clearRect(0, 0, w, h);
      const activeSkill = skillMap.get(activeSkillId);
      const drawn = new Set();

      data.skills.forEach((skill) => {
        const from = orbPositions.get(skill.id);
        if (!from) return;

        skill.links.forEach((targetId) => {
          const edgeKey = [skill.id, targetId].sort().join('::');
          if (drawn.has(edgeKey)) return;
          drawn.add(edgeKey);

          const to = orbPositions.get(targetId);
          if (!to) return;

          const isHighlighted =
            activeSkill &&
            (skill.id === activeSkill.id || targetId === activeSkill.id);

          lCtx.beginPath();
          lCtx.moveTo(from.x, from.y);
          lCtx.lineTo(to.x, to.y);

          if (isHighlighted) {
            const grad = lCtx.createLinearGradient(from.x, from.y, to.x, to.y);
            grad.addColorStop(0, 'rgba(200, 182, 255, 0.85)');
            grad.addColorStop(0.5, 'rgba(110, 198, 255, 0.92)');
            grad.addColorStop(1, 'rgba(227, 217, 255, 0.8)');
            lCtx.strokeStyle = grad;
            lCtx.lineWidth = 1.65;
            lCtx.shadowColor = 'rgba(110, 198, 255, 0.65)';
            lCtx.shadowBlur = 10;
          } else {
            lCtx.strokeStyle = 'rgba(200, 182, 255, 0.1)';
            lCtx.lineWidth = 0.8;
            lCtx.shadowBlur = 0;
          }
          lCtx.stroke();
        });
      });

      lCtx.shadowBlur = 0;
      requestAnimationFrame(renderOrbit);
    }

    skillsUniverse.addEventListener('mouseenter', () => {
      isPointerInsideOrbit = true;
    });
    skillsUniverse.addEventListener('mouseleave', () => {
      isPointerInsideOrbit = false;
    });

    if (orbitToggleBtn && orbitToggleLabel) {
      const updateToggleUI = () => {
        orbitToggleBtn.setAttribute('aria-pressed', String(isOrbitPaused));
        orbitToggleLabel.textContent = isOrbitPaused ? 'Resume Orbit' : 'Pause Orbit';
        const icon = orbitToggleBtn.querySelector('.toggle-icon');
        if (icon) icon.textContent = isOrbitPaused ? '▷' : 'Ⅱ';
      };
      updateToggleUI();

      orbitToggleBtn.addEventListener('click', () => {
        isOrbitPaused = !isOrbitPaused;
        updateToggleUI();
      });
    }

    sizeLinkCanvas();
    window.addEventListener('resize', sizeLinkCanvas);
    selectSkill(activeSkillId);
    requestAnimationFrame(renderOrbit);
  }

  /* ---------- 03 · PROJECTS — Alternating Spreads & Modal ---------- */
  const projectsShowcase = document.getElementById('projects-showcase');
  const futureNodesWrap = document.getElementById('future-nodes');
  const projectModalBody = document.getElementById('project-modal-body');

  function openProjectModal(project) {
    if (!projectModalBody) return;

    const highlightsHtml = project.highlights.map((h) => `<li>${h}</li>`).join('');
    const archHtml = project.architecture
      .map(
        (a) => `
        <div class="modal-arch-item">
          <h4>${a.layer}</h4>
          <p>${a.detail}</p>
        </div>`
      )
      .join('');

    projectModalBody.innerHTML = `
      <p class="modal-kicker">${project.number} · ${project.category}</p>
      <h3 class="modal-title" id="modal-title">${project.title}</h3>
      <p class="modal-subtitle">${project.subtitle}</p>
      <p class="modal-desc">${project.description}</p>
      <p class="modal-section-title">System Highlights</p>
      <ul class="modal-highlights">${highlightsHtml}</ul>
      <p class="modal-section-title">Conceptual Architecture</p>
      <div class="modal-arch-grid">${archHtml}</div>
      <p class="modal-note">✦ ${project.statusNote}</p>
    `;
    openModal('project-modal');
  }

  if (projectsShowcase) {
    data.projects.forEach((project, index) => {
      const spread = document.createElement('article');
      spread.className = `project-spread ${index % 2 === 1 ? 'is-reversed' : ''} reveal reveal-up`;

      const visualContent =
        project.previewType === 'image'
          ? `
            <img src="${project.image}" alt="${project.imageAlt}" loading="lazy" />
            <div class="project-visual-overlay" aria-hidden="true"></div>
            <div class="project-telemetry-float" aria-hidden="true">
              ${project.telemetry
                .map(
                  (t) => `
                  <span class="telemetry-pill">
                    <span class="telemetry-dot"></span>
                    ${t.label} · ${t.state}
                  </span>`
                )
                .join('')}
            </div>`
          : `
            <div class="live-cosmos-preview" aria-label="Animated preview of the Celestial Portfolio universe">
              <div class="mini-stars" aria-hidden="true"></div>
              <div class="mini-orbit-two" aria-hidden="true"></div>
              <div class="mini-orbit-one" aria-hidden="true"></div>
              <div class="mini-moon" aria-hidden="true"></div>
              <span class="mini-caption">Live Pure CSS &amp; Canvas Cosmos</span>
            </div>`;

      spread.innerHTML = `
        <div class="project-visual tilt-card" data-tilt-max="5">
          ${visualContent}
        </div>
        <div class="project-copy">
          <p class="project-index-line">
            <span class="project-number">${project.number}</span>
            <span>${project.category}</span>
          </p>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-subtitle">${project.subtitle}</p>
          <p class="project-description">${project.description}</p>
          <div class="project-tags">
            ${project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join('')}
          </div>
          <div class="project-actions">
            <button type="button" class="btn btn-celestial project-action-primary magnetic" data-magnetic-strength="0.24" data-inspect-project="${project.id}">
              <span class="btn-sheen" aria-hidden="true"></span>
              <span class="btn-label">Inspect Architecture</span>
              <span class="btn-arrow" aria-hidden="true">→</span>
            </button>
            <button type="button" class="project-link-ghost" data-placeholder-link="GitHub repository for ${project.title}">
              GitHub ↗
            </button>
            <button type="button" class="project-link-ghost" data-placeholder-link="Live demo link for ${project.title}">
              Live Demo ↗
            </button>
          </div>
        </div>
      `;

      projectsShowcase.appendChild(spread);
    });

    projectsShowcase.addEventListener('click', (e) => {
      const inspectBtn = e.target.closest('[data-inspect-project]');
      if (inspectBtn) {
        const proj = data.projects.find((p) => p.id === inspectBtn.dataset.inspectProject);
        if (proj) openProjectModal(proj);
        return;
      }

      const placeholderBtn = e.target.closest('[data-placeholder-link]');
      if (placeholderBtn) {
        showToast(`${placeholderBtn.dataset.placeholderLink} — placeholder ready to link.`);
      }
    });
  }

  if (futureNodesWrap) {
    data.futureProjects.forEach((fp) => {
      const node = document.createElement('button');
      node.type = 'button';
      node.className = 'future-node';
      node.innerHTML = `
        <div class="future-node-top">
          <span class="future-node-index">${fp.index} · UNCHARTED</span>
          <span class="future-node-orb" aria-hidden="true"></span>
        </div>
        <h4 class="future-node-title">${fp.title}</h4>
        <p class="future-node-summary">${fp.summary}</p>
        <span class="future-node-kind">✦ ${fp.kind}</span>
      `;
      node.addEventListener('click', () => {
        showToast(`${fp.title} is currently in ideation & orbit planning.`);
      });
      futureNodesWrap.appendChild(node);
    });
  }

  /* ---------- 04 · EDUCATION — Animated Timeline ---------- */
  const timelineList = document.getElementById('timeline-list');
  if (timelineList) {
    data.timeline.forEach((item, index) => {
      const li = document.createElement('li');
      const sideReveal = index % 2 === 0 ? 'reveal-left' : 'reveal-right';
      li.className = `timeline-item ${item.featured ? 'is-featured' : ''} reveal ${sideReveal}`;
      li.innerHTML = `
        <span class="timeline-node" aria-hidden="true"></span>
        <div class="timeline-content">
          <p class="timeline-phase">${item.phase}</p>
          <h3 class="timeline-title">${item.title}</h3>
          <p class="timeline-institution">${item.institution}</p>
          <p class="timeline-desc">${item.description}</p>
          <div class="timeline-tags">
            ${item.tags.map((t) => `<span class="timeline-tag">${t}</span>`).join('')}
          </div>
        </div>
      `;
      timelineList.appendChild(li);
    });
  }

  /* ---------- 05 · BEYOND TECHNOLOGY — Interactive Moodboard ---------- */
  const moodCanvas = document.getElementById('moodboard-canvas');
  const moodFilterBtns = Array.from(document.querySelectorAll('.mood-filter-btn'));
  const moodModalBody = document.getElementById('mood-modal-body');

  function openMoodModal(entry) {
    if (!moodModalBody) return;

    const mediaBlock =
      entry.type === 'image'
        ? `<img src="${entry.image}" alt="${entry.imageAlt}" />`
        : `<div class="mood-lightbox-quote-card">${entry.quote}</div>`;

    moodModalBody.innerHTML = `
      <div class="mood-lightbox-grid">
        <div class="mood-lightbox-media">${mediaBlock}</div>
        <div>
          <p class="modal-kicker">${entry.coord} · ${entry.categoryLabel.toUpperCase()}</p>
          <h3 class="modal-title" id="mood-modal-title">${entry.title}</h3>
          <p class="modal-desc">${entry.reflection}</p>
          <p class="mood-lightbox-quote">${entry.quote}</p>
        </div>
      </div>
    `;
    openModal('mood-modal');
  }

  if (moodCanvas) {
    const tileEls = [];

    data.moodboard.forEach((entry) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'mood-tile reveal reveal-up';
      tile.dataset.category = entry.category;
      tile.dataset.layout = entry.layout;
      tile.setAttribute('aria-label', `${entry.categoryLabel}: ${entry.title}. Click to read reflection.`);

      let bgHtml = '';
      if (entry.type === 'image') {
        bgHtml = `
          <img class="mood-tile-media" src="${entry.image}" alt="${entry.imageAlt}" loading="lazy" />
          <div class="mood-tile-shade" aria-hidden="true"></div>
        `;
      } else if (entry.type === 'editorial') {
        bgHtml = `
          <div class="mood-editorial-surface" aria-hidden="true">
            <span class="editorial-quote-mark">“</span>
          </div>
        `;
      } else {
        bgHtml = `
          <div class="mood-spotlight-surface" aria-hidden="true">
            <div class="spotlight-arcs"></div>
          </div>
        `;
      }

      tile.innerHTML = `
        ${bgHtml}
        <div class="mood-tile-content">
          <div class="mood-tile-top">
            <span class="mood-coord">${entry.coord}</span>
            <span class="mood-expand-icon" aria-hidden="true">+</span>
          </div>
          <div class="mood-tile-bottom">
            <h3 class="mood-tile-title">${entry.title}</h3>
            <p class="mood-tile-caption">${entry.caption}</p>
          </div>
        </div>
      `;

      tile.addEventListener('click', () => openMoodModal(entry));
      moodCanvas.appendChild(tile);
      tileEls.push(tile);
    });

    moodFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        moodFilterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        moodCanvas.classList.toggle('is-filtered', filter !== 'all');
        tileEls.forEach((tile) => {
          const match = filter === 'all' || tile.dataset.category === filter;
          tile.classList.toggle('is-filtered-out', !match);
        });
      });
    });
  }

  /* ---------- 06 · CONTACT — Copy Email Placeholder ---------- */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'hello@shainejanson.dev';
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} (placeholder email) to clipboard`);
      } catch {
        showToast(`Email placeholder: ${email}`);
      }
    });
  }

  /* Bind reveal observer & magnetic/tilt controls to dynamically created elements */
  if (typeof window.registerRevealElements === 'function') {
    window.registerRevealElements();
  }
  if (typeof window.bindMotionControls === 'function') {
    window.bindMotionControls();
  }
})();
