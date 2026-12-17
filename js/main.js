/**
 * SANJEET — PORTFOLIO LANDING INTERACTIONS
 * Renders projects, experience slots, interactive hero/AI panels,
 * contact actions, mobile drawer, active nav state, and scroll reveals.
 */

(function initPortfolio() {
  const config = window.PORTFOLIO_CONFIG;
  const projects = window.PORTFOLIO_PROJECTS || [];
  const additionalSlots = window.ADDITIONAL_PROJECTS_SLOTS || [];

  /* ------------------------------------------------------------------------
     1. Render Selected Works Grid & Discipline Filter
     ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById('projects-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  function renderProjects(activeFilter = 'all') {
    if (!projectsGrid) return;

    projectsGrid.innerHTML = projects
      .map((project) => {
        const matches = activeFilter === 'all' || project.filterGroup === activeFilter;
        const isFeatured = project.featured && activeFilter === 'all';
        const caseUrl = `case-study.html?project=${encodeURIComponent(project.id)}`;
        const mockupHtml = window.renderProjectMockup(project.id, isFeatured ? 'detailed' : 'card');
        const highlightsHtml = project.highlights
          .slice(0, isFeatured ? 8 : 6)
          .map((item) => `<span class="highlight-chip">${item}</span>`)
          .join('');

        return `
          <article class="project-card ${isFeatured ? 'project-card--featured' : ''} ${matches ? '' : 'is-hidden'}" data-reveal>
            <div class="project-card__media">
              <a class="project-card__media-link" href="${caseUrl}" aria-label="View ${project.title} case study">
                ${mockupHtml}
              </a>
            </div>
            <div class="project-card__body">
              <div>
                <div class="project-card__meta">
                  <span class="project-card__index">
                    <span class="project-card__index-badge">${project.number}</span>
                    <span>${project.category}</span>
                  </span>
                  <span>${project.dateLabel}</span>
                </div>
                <h3 class="project-card__title">
                  <a href="${caseUrl}">${project.title}</a>
                </h3>
                <p class="project-card__role">${project.role}</p>
                <p class="project-card__desc">${project.shortDesc}</p>
                <div class="project-card__highlights">${highlightsHtml}</div>
              </div>
              <div class="project-card__footer">
                <a href="${caseUrl}" class="btn btn--primary btn--sm">View Case Study &rarr;</a>
                <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted-aa);">16-Section Breakdown</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    observeReveals();
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderProjects(btn.dataset.filter || 'all');
    });
  });

  renderProjects('all');

  /* ------------------------------------------------------------------------
     2. Render Additional Projects Slots
     ------------------------------------------------------------------------ */
  const additionalEl = document.getElementById('additional-slots');
  if (additionalEl) {
    additionalEl.innerHTML = additionalSlots
      .map(
        (slot) => `
          <div class="slot-card">
            <div class="slot-card__tag">${slot.tag}</div>
            <div class="slot-card__title">${slot.title}</div>
            <p style="margin-top:0.35rem;font-size:0.82rem;color:var(--text-muted-aa);">${slot.note}</p>
          </div>
        `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     3. Render Experience Timeline (Editable Career Slots)
     ------------------------------------------------------------------------ */
  const timelineEl = document.getElementById('experience-timeline');
  if (timelineEl && config?.experienceTimeline) {
    timelineEl.innerHTML = config.experienceTimeline
      .map(
        (entry) => `
          <article class="timeline-item">
            <div class="timeline-item__top">
              <div>
                <span class="eyebrow">${entry.positioning}</span>
                <h3 class="timeline-item__role" style="margin-top:0.35rem;">${entry.jobTitle}</h3>
              </div>
              <span class="timeline-item__duration">${entry.duration}</span>
            </div>
            <div class="timeline-fields">
              <div>
                <div class="timeline-field__label">Company Name</div>
                <div class="timeline-field__val"><span class="template-slot">${entry.company}</span></div>
              </div>
              <div>
                <div class="timeline-field__label">Location</div>
                <div class="timeline-field__val"><span class="template-slot">${entry.location}</span></div>
              </div>
              <div>
                <div class="timeline-field__label">Responsibilities</div>
                <div class="timeline-field__val">${entry.responsibilities}</div>
              </div>
              <div>
                <div class="timeline-field__label">Key Contributions</div>
                <div class="timeline-field__val">${entry.contributions}</div>
              </div>
              <div style="grid-column:1 / -1;">
                <div class="timeline-field__label">Selected Projects</div>
                <div class="timeline-field__val" style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.4rem;">
                  ${entry.selectedProjects.map((p) => `<span class="highlight-chip">${p}</span>`).join('')}
                </div>
              </div>
            </div>
          </article>
        `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     4. Hero Interactive Preview Lens Switcher
     ------------------------------------------------------------------------ */
  const heroLensPanel = document.getElementById('hero-lens-panel');
  const heroLensButtons = document.querySelectorAll('[data-hero-lens]');
  const heroLensContent = {
    tokens: `
      <div class="spec-card spec-card--span-7">
        <div class="spec-card__label">Type Scale &amp; Hierarchy</div>
        <div class="specimen-aa">Aa</div>
        <p style="margin-top:0.55rem;font-size:0.82rem;color:var(--text-muted-aa);">Space Grotesk Display + Inter UI with tabular metrics for dense enterprise views.</p>
      </div>
      <div class="spec-card spec-card--dark spec-card--span-5">
        <div class="spec-card__label">Practice Focus</div>
        <div style="font-family:var(--font-display);font-size:1.85rem;font-weight:600;color:var(--accent);line-height:1.05;">3+ Yrs</div>
        <p style="margin-top:0.5rem;font-size:0.78rem;color:var(--text-on-dark-muted);">Research to developer-ready systems.</p>
      </div>
      <div class="spec-card spec-card--span-6">
        <div class="spec-card__label">Editorial Surface Tokens</div>
        <div class="token-swatches" aria-hidden="true">
          <span class="token-swatch" style="background:#F7F7F4;"></span>
          <span class="token-swatch" style="background:#EEEEEA;"></span>
          <span class="token-swatch" style="background:#C7F36B;"></span>
          <span class="token-swatch" style="background:#171717;"></span>
        </div>
        <p style="margin-top:0.55rem;font-family:var(--font-mono);font-size:0.68rem;color:var(--text-muted-aa);">#F7F7F4 / #C7F36B / #171717</p>
      </div>
      <div class="spec-card spec-card--span-6">
        <div class="spec-card__label">Accessibility Target</div>
        <div style="font-family:var(--font-display);font-size:1.15rem;font-weight:600;">WCAG AA / AAA</div>
        <p style="margin-top:0.35rem;font-size:0.8rem;color:var(--text-muted-aa);">Keyboard navigable, semantic clarity &amp; verified contrast.</p>
      </div>
    `,
    workflow: `
      <div class="spec-card spec-card--span-12" style="grid-column:1 / -1;">
        <div class="spec-card__label">Product Problem-Solving Loop</div>
        <div style="display:grid;gap:0.55rem;margin-top:0.35rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0.7rem;border-radius:6px;background:var(--bg-surface);font-size:0.84rem;">
            <span><strong>01. Frame</strong> — User pain points &amp; system constraints</span>
            <span class="mockup-pill">Research</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0.7rem;border-radius:6px;background:var(--bg-surface);font-size:0.84rem;">
            <span><strong>02. Structure</strong> — Information architecture &amp; flows</span>
            <span class="mockup-pill">IA / Flows</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:0.5rem 0.7rem;border-radius:6px;background:var(--bg-dark);color:var(--text-on-dark);font-size:0.84rem;">
            <span><strong>03. Ship</strong> — Tokenized UI, prototypes &amp; handoff</span>
            <span class="mockup-pill mockup-pill--lime">Delivery</span>
          </div>
        </div>
      </div>
    `
  };

  heroLensButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      heroLensButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      if (heroLensPanel && heroLensContent[btn.dataset.heroLens]) {
        heroLensPanel.innerHTML = heroLensContent[btn.dataset.heroLens];
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. AI & Innovation Interactive Schematic
     ------------------------------------------------------------------------ */
  const aiPipelineEl = document.getElementById('ai-pipeline-display');
  const aiTabs = document.querySelectorAll('[data-ai-mode]');
  const aiModes = {
    product: [
      {
        kicker: 'Input Signal',
        title: 'User Intent & Context Parsing',
        detail: 'Convert unstructured task inputs (e.g., job descriptions or search criteria) into transparent structured parameters.',
        pill: 'Human-AI',
        accent: false
      },
      {
        kicker: 'Explainable Layer',
        title: 'Evidence-First Scoring & Matching',
        detail: 'Surface exact reasons behind AI recommendations so domain experts stay confident and in control.',
        pill: 'Trust',
        accent: true
      },
      {
        kicker: 'Override & Control',
        title: 'Direct Human Decision & Audit Trail',
        detail: 'Every automated suggestion allows instant editing, filtering, or manual stage progression.',
        pill: 'Control',
        accent: false
      }
    ],
    workflow: [
      {
        kicker: 'Discovery Synthesis',
        title: 'AI-Assisted Research Clustering',
        detail: 'Accelerate theme extraction and edge-case brainstorming while validating directly against user goals.',
        pill: 'Workflow',
        accent: false
      },
      {
        kicker: 'Prompt Engineering',
        title: 'Structured Design Constraint Prompts',
        detail: 'Use system-level prompts to rapidly test microcopy clarity, information hierarchy, and empty states.',
        pill: 'Prompting',
        accent: true
      },
      {
        kicker: 'System Consistency',
        title: 'Token & Accessibility Guardrails',
        detail: 'Anchor AI-assisted iterations inside strict Figma tokens, Auto Layout rules, and WCAG compliance.',
        pill: 'Systems',
        accent: false
      }
    ],
    genui: [
      {
        kicker: 'Adaptive Canvas',
        title: 'Context-Aware Interface Assembly',
        detail: 'Explore interfaces that dynamically surface the right chart, table, or action drawer based on user intent.',
        pill: 'GenUI',
        accent: false
      },
      {
        kicker: 'Intelligent Dashboards',
        title: 'Exception-Driven Operational Views',
        detail: 'Highlight anomalies, bottlenecks, and priority queues instead of overwhelming operators with static noise.',
        pill: 'Dashboards',
        accent: true
      },
      {
        kicker: 'Predictable Bounds',
        title: 'Deterministic Component Grammar',
        detail: 'Constrain generative layouts to verified design system primitives for visual stability.',
        pill: 'Grammar',
        accent: false
      }
    ]
  };

  function renderAiMode(modeKey) {
    if (!aiPipelineEl || !aiModes[modeKey]) return;
    aiPipelineEl.innerHTML = aiModes[modeKey]
      .map(
        (node) => `
          <div class="ai-node ${node.accent ? 'ai-node--accent' : ''}">
            <div>
              <div class="ai-node__kicker">${node.kicker}</div>
              <div class="ai-node__title">${node.title}</div>
              <p class="ai-node__detail">${node.detail}</p>
            </div>
            <span class="ai-node__pill">${node.pill}</span>
          </div>
        `
      )
      .join('');
  }

  aiTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      aiTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderAiMode(tab.dataset.aiMode);
    });
  });

  renderAiMode('product');

  /* ------------------------------------------------------------------------
     6. Contact Details, Copy Email & Footer Social Links
     ------------------------------------------------------------------------ */
  const contactList = document.getElementById('contact-details-list');
  const footerSocial = document.getElementById('footer-social-links');
  const c = config.contact;

  if (contactList) {
    const emailMarkup = c.emailHref
      ? `<a class="contact-link" href="${c.emailHref}">${c.email}</a>`
      : `<span class="template-slot">${c.email}</span>`;
    const linkedinMarkup = c.linkedinHref
      ? `<a class="contact-link" href="${c.linkedinHref}" target="_blank" rel="noopener noreferrer">${c.linkedinLabel} &nearr;</a>`
      : `<a class="contact-link" href="#contact-form" title="Configure your LinkedIn URL in js/projects-data.js">${c.linkedinLabel}</a>`;
    const behanceMarkup = c.behanceHref
      ? `<a class="contact-link" href="${c.behanceHref}" target="_blank" rel="noopener noreferrer">${c.behanceLabel} &nearr;</a>`
      : `<a class="contact-link" href="#contact-form" title="Configure your Behance URL in js/projects-data.js">${c.behanceLabel}</a>`;

    contactList.innerHTML = `
      <li class="contact-item">
        <span class="contact-item__label">Email</span>
        <div class="contact-item__value">
          ${emailMarkup}
          <button type="button" class="copy-btn" id="copy-email-btn">Copy Email</button>
        </div>
      </li>
      <li class="contact-item">
        <span class="contact-item__label">LinkedIn</span>
        <div class="contact-item__value">${linkedinMarkup}</div>
      </li>
      <li class="contact-item">
        <span class="contact-item__label">Behance</span>
        <div class="contact-item__value">${behanceMarkup}</div>
      </li>
      <li class="contact-item">
        <span class="contact-item__label">Portfolio</span>
        <div class="contact-item__value"><span>Sanjeet</span></div>
      </li>
    `;

    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const textToCopy = c.email;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(textToCopy);
          } else {
            const temp = document.createElement('textarea');
            temp.value = textToCopy;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            temp.remove();
          }
          copyBtn.textContent = 'Copied!';
          setTimeout(() => {
            copyBtn.textContent = 'Copy Email';
          }, 2200);
        } catch {
          copyBtn.textContent = 'Copy unavailable';
        }
      });
    }
  }

  if (footerSocial) {
    footerSocial.innerHTML = `
      <a href="${c.linkedinHref || '#contact'}" ${c.linkedinHref ? 'target="_blank" rel="noopener noreferrer"' : ''}>LinkedIn</a>
      <a href="${c.behanceHref || '#contact'}" ${c.behanceHref ? 'target="_blank" rel="noopener noreferrer"' : ''}>Behance</a>
      <a href="${c.emailHref || '#contact'}">Email</a>
    `;
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Validation & Handling
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const subject = contactForm.elements.subject.value.trim();
      const message = contactForm.elements.message.value.trim();

      if (!name || !email || !subject || !message) {
        formStatus.className = 'form-status is-error';
        formStatus.textContent = 'Please complete all fields before sending.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.className = 'form-status is-error';
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      if (c.emailHref && c.emailHref.startsWith('mailto:')) {
        const mailtoUrl = `${c.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
          `From: ${name} (${email})\n\n${message}`
        )}`;
        window.location.href = mailtoUrl;
      }

      formStatus.className = 'form-status is-success';
      formStatus.textContent = c.emailHref
        ? 'Thank you — your message draft has been prepared in your mail client.'
        : 'Message validated! Add your email in js/projects-data.js or connect a form endpoint to route submissions.';
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     8. Mobile Menu, Active Scroll Spy, Back to Top & Reveals
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  function setMenuOpen(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileMenu.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // Active Navigation State via IntersectionObserver
  const navLinks = document.querySelectorAll('.nav-link[data-nav]');
  const observedSections = ['work', 'about', 'expertise', 'resume', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.nav === entry.target.id);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  // Back to Top
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Subtle Scroll Reveal
  function observeReveals() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealEls.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        revealObserver.observe(el);
      }
    });
  }

  observeReveals();
})();
