/**
 * SANJEET — CASE STUDY TEMPLATE RENDERER
 * Populates all 16 editorial case study sections, interactive TOC rail,
 * product UI mockups, and previous/next case study navigation.
 */

(function initCaseStudy() {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const config = window.PORTFOLIO_CONFIG || { contact: {} };
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('project');

  const currentIndex = Math.max(
    0,
    projects.findIndex((p) => p.id === requestedId)
  );
  const project = projects[currentIndex] || projects[0];
  if (!project) return;

  const cs = project.caseStudy;
  document.title = `${project.title} — Sanjeet Case Study`;

  /* ------------------------------------------------------------------------
     1. Hero Header & Showcase Banner
     ------------------------------------------------------------------------ */
  const heroEl = document.getElementById('cs-hero-content');
  const bannerEl = document.getElementById('cs-showcase-banner');

  if (heroEl) {
    heroEl.innerHTML = `
      <span class="eyebrow">Case Study ${project.number} &bull; ${project.category}</span>
      <h1 class="cs-title" style="margin-top:0.75rem;">${project.title}</h1>
      <p class="cs-subtitle">${project.shortDesc}</p>
      <div class="cs-meta-strip">
        <div>
          <div class="cs-meta-item__label">Role</div>
          <div class="cs-meta-item__value">${project.role}</div>
        </div>
        <div>
          <div class="cs-meta-item__label">Category</div>
          <div class="cs-meta-item__value">${project.category}</div>
        </div>
        <div>
          <div class="cs-meta-item__label">Key Contributions</div>
          <div class="cs-meta-item__value">${project.highlights.slice(0, 4).join(' • ')}</div>
        </div>
      </div>
    `;
  }

  if (bannerEl) {
    bannerEl.innerHTML = window.renderProjectMockup(project.id, 'detailed');
  }

  /* ------------------------------------------------------------------------
     2. 16 Required Case Study Sections
     ------------------------------------------------------------------------ */
  const sectionSpecs = [
    {
      num: '01',
      id: 'overview',
      title: 'Project overview',
      html: `<p class="cs-prose">${cs.overview}</p>`
    },
    {
      num: '02',
      id: 'background',
      title: 'Project background',
      html: `<p class="cs-prose">${cs.background}</p>`
    },
    {
      num: '03',
      id: 'problem',
      title: 'Problem statement',
      html: `<p class="cs-prose">${cs.problemStatement}</p>`
    },
    {
      num: '04',
      id: 'challenge',
      title: 'Design challenge',
      html: `<p class="cs-prose">${cs.designChallenge}</p>`
    },
    {
      num: '05',
      id: 'research',
      title: 'Research and discovery',
      html: `
        <p class="cs-prose">${cs.researchDiscovery.summary}</p>
        <div class="cs-grid-2">
          ${cs.researchDiscovery.bullets
            .map(
              (b, idx) => `
                <div class="cs-card">
                  <div class="cs-card__kicker">Discovery Focus 0${idx + 1}</div>
                  <div class="cs-card__body" style="color:var(--text-primary);margin-top:0.4rem;">${b}</div>
                </div>
              `
            )
            .join('')}
        </div>
        <div class="cs-doc-slot">
          <span class="cs-doc-slot__badge">Documentation Slot — Research Findings</span>
          <p class="cs-doc-slot__text">${cs.researchDiscovery.docSlot}</p>
        </div>
      `
    },
    {
      num: '06',
      id: 'personas',
      title: 'User personas',
      html: `
        <div class="cs-grid-2">
          ${cs.personas
            .map(
              (persona, idx) => `
                <div class="cs-card">
                  <div class="cs-card__kicker">Persona 0${idx + 1}</div>
                  <h3 class="cs-card__title">${persona.name}</h3>
                  <p class="cs-card__body"><strong>Context:</strong> ${persona.context}</p>
                  <p class="cs-card__body"><strong>Core Needs:</strong> ${persona.needs}</p>
                </div>
              `
            )
            .join('')}
        </div>
      `
    },
    {
      num: '07',
      id: 'user-flow',
      title: 'User journey / User flow',
      html: `
        <p class="cs-prose">End-to-end task progression designed to minimize friction and keep status transparent at each step.</p>
        <div class="cs-flow-strip">
          ${cs.userFlow
            .map(
              (step, idx) => `
                <div class="cs-flow-node">
                  <div class="cs-flow-node__step">Step ${String(idx + 1).padStart(2, '0')}</div>
                  <div class="cs-flow-node__label">${step}</div>
                </div>
              `
            )
            .join('')}
        </div>
      `
    },
    {
      num: '08',
      id: 'ia',
      title: 'Information architecture',
      html: `<p class="cs-prose">${cs.informationArchitecture}</p>`
    },
    {
      num: '09',
      id: 'wireframes',
      title: 'Wireframes',
      html: `
        <p class="cs-prose">${cs.wireframes}</p>
        <div class="cs-doc-slot">
          <span class="cs-doc-slot__badge">Artifact Slot — Low-Fidelity Wireframes</span>
          <p class="cs-doc-slot__text">Attach or embed exported Figma/FigJam wireframe frames for ${project.title} here when adding final visual exports.</p>
        </div>
      `
    },
    {
      num: '10',
      id: 'exploration',
      title: 'Design exploration',
      html: `<p class="cs-prose">${cs.designExploration}</p>`
    },
    {
      num: '11',
      id: 'design-system',
      title: 'Design system',
      html: `
        <p class="cs-prose">${cs.designSystem}</p>
        <div class="cs-grid-2">
          <div class="cs-card">
            <div class="cs-card__kicker">Key Deliverables</div>
            <div class="cs-card__body" style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.65rem;">
              ${project.highlights.map((h) => `<span class="highlight-chip">${h}</span>`).join('')}
            </div>
          </div>
          <div class="cs-card">
            <div class="cs-card__kicker">Handoff Readiness</div>
            <p class="cs-card__body">Component states, spacing tokens, and accessibility rules structured for predictable front-end implementation.</p>
          </div>
        </div>
      `
    },
    {
      num: '12',
      id: 'final-ui',
      title: 'Final UI screens',
      html: `
        <p class="cs-prose">${cs.finalUiCaption}</p>
        <div style="margin-top:1.35rem;">${window.renderProjectMockup(project.id, 'detailed')}</div>
      `
    },
    {
      num: '13',
      id: 'prototype',
      title: 'Interaction design and prototype',
      html: `<p class="cs-prose">${cs.interactionPrototype}</p>`
    },
    {
      num: '14',
      id: 'decisions',
      title: 'Design decisions and rationale',
      html: `
        <div class="cs-grid-2">
          ${cs.decisionsRationale
            .map(
              (item, idx) => `
                <div class="cs-card">
                  <div class="cs-card__kicker">Decision 0${idx + 1}</div>
                  <h3 class="cs-card__title">${item.decision}</h3>
                  <p class="cs-card__body">${item.rationale}</p>
                </div>
              `
            )
            .join('')}
        </div>
      `
    },
    {
      num: '15',
      id: 'challenges-solutions',
      title: 'Challenges and solutions',
      html: `
        <div class="cs-grid-2">
          ${cs.challengesSolutions
            .map(
              (item) => `
                <div class="cs-card">
                  <div class="cs-card__kicker">Challenge</div>
                  <h3 class="cs-card__title">${item.challenge}</h3>
                  <p class="cs-card__body"><strong>Solution:</strong> ${item.solution}</p>
                </div>
              `
            )
            .join('')}
        </div>
      `
    },
    {
      num: '16',
      id: 'outcome',
      title: 'Outcome and learnings',
      html: `
        <p class="cs-prose">${cs.outcomeLearnings.summary}</p>
        <div class="cs-doc-slot">
          <span class="cs-doc-slot__badge">Documentation Slot — Outcomes &amp; Metrics</span>
          <p class="cs-doc-slot__text">${cs.outcomeLearnings.docSlot}</p>
        </div>
      `
    }
  ];

  const tocEl = document.getElementById('cs-toc');
  const sectionsEl = document.getElementById('cs-sections');

  if (tocEl) {
    tocEl.innerHTML = sectionSpecs
      .map(
        (sec, idx) => `
          <li>
            <a class="cs-toc__link ${idx === 0 ? 'is-active' : ''}" href="#${sec.id}" data-toc="${sec.id}">
              <span>${sec.num}</span>
              <span>${sec.title}</span>
            </a>
          </li>
        `
      )
      .join('');
  }

  if (sectionsEl) {
    sectionsEl.innerHTML = sectionSpecs
      .map(
        (sec) => `
          <section class="cs-section" id="${sec.id}" aria-labelledby="heading-${sec.id}">
            <div class="cs-section__head">
              <span class="cs-section__num">${sec.num}</span>
              <h2 class="cs-section__title" id="heading-${sec.id}">${sec.title}</h2>
            </div>
            ${sec.html}
          </section>
        `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     3. Active TOC Highlighting, Prev/Next Case Study & Mobile Menu
     ------------------------------------------------------------------------ */
  const tocLinks = document.querySelectorAll('.cs-toc__link[data-toc]');
  const sectionNodes = sectionSpecs.map((s) => document.getElementById(s.id)).filter(Boolean);

  if ('IntersectionObserver' in window && sectionNodes.length) {
    const tocObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tocLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.toc === entry.target.id);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );
    sectionNodes.forEach((n) => tocObserver.observe(n));
  }

  const nextGrid = document.getElementById('cs-next-grid');
  if (nextGrid && projects.length > 1) {
    const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
    const nextProject = projects[(currentIndex + 1) % projects.length];

    nextGrid.innerHTML = `
      <a class="cs-next-card" href="case-study.html?project=${encodeURIComponent(prevProject.id)}">
        <span class="cs-next-card__dir">&larr; Previous Case Study (${prevProject.number})</span>
        <span class="cs-next-card__title">${prevProject.title}</span>
        <span style="font-size:0.86rem;color:var(--text-muted-aa);">${prevProject.category}</span>
      </a>
      <a class="cs-next-card" href="case-study.html?project=${encodeURIComponent(nextProject.id)}">
        <span class="cs-next-card__dir">Next Case Study (${nextProject.number}) &rarr;</span>
        <span class="cs-next-card__title">${nextProject.title}</span>
        <span style="font-size:0.86rem;color:var(--text-muted-aa);">${nextProject.category}</span>
      </a>
    `;
  }

  // Footer links + Back to Top + Mobile Menu
  const footerSocial = document.getElementById('footer-social-links');
  if (footerSocial) {
    const c = config.contact;
    footerSocial.innerHTML = `
      <a href="${c.linkedinHref || 'index.html#contact'}" ${c.linkedinHref ? 'target="_blank" rel="noopener noreferrer"' : ''}>LinkedIn</a>
      <a href="${c.behanceHref || 'index.html#contact'}" ${c.behanceHref ? 'target="_blank" rel="noopener noreferrer"' : ''}>Behance</a>
      <a href="${c.emailHref || 'index.html#contact'}">Email</a>
    `;
  }

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      mobileMenu.setAttribute('aria-hidden', String(open));
      mobileMenu.classList.toggle('is-open', !open);
      document.body.style.overflow = !open ? 'hidden' : '';
    });
  }
})();
