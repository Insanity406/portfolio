/**
 * SANJEET — PRODUCT UI MOCKUPS RENDERER
 * Renders crisp, authentic product interface previews for each project
 * without relying on generic stock imagery or decorative placeholders.
 */

window.renderProjectMockup = function renderProjectMockup(projectId, variant) {
  const isDetailed = variant === 'detailed';

  switch (projectId) {
    case 'drone-learning-experience':
      return `
        <div class="mockup-frame mockup-frame--dark" role="img" aria-label="Drone Learning Experience desktop interface preview showing flight viewport, dual-stick controller, and nine-screen learning progression">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span>flight-academy.app / lesson-04-hover-control</span>
            <span class="mockup-pill mockup-pill--lime">Screen 04 / 09</span>
          </div>
          <div class="drone-ui">
            <div class="drone-hud-grid">
              <div class="drone-viewport">
                <div class="drone-viewport__top">
                  <span>ALT 12.4m • MODE 2</span>
                  <span>STABILITY: LOCKED</span>
                </div>
                <div class="drone-reticle">
                  <div>
                    <div style="font-size:0.65rem;font-family:var(--font-mono);color:#A6A6A1;text-transform:uppercase;">Active Exercise</div>
                    <div style="font-size:0.92rem;font-weight:600;margin-top:2px;">Maintain 12m Hover &amp; Smooth Yaw</div>
                    <div style="font-size:0.74rem;color:#A6A6A1;margin-top:3px;">Hold left stick neutral after climb; rotate gently right.</div>
                  </div>
                  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
                    <circle cx="28" cy="28" r="24" stroke="rgba(199,243,107,0.45)" stroke-dasharray="3 3"/>
                    <circle cx="28" cy="28" r="5" fill="#C7F36B"/>
                    <path d="M13 13L21 21M43 13L35 21M13 43L21 35M43 43L35 35" stroke="#F7F7F4" stroke-width="1.6" stroke-linecap="round"/>
                    <circle cx="12" cy="12" r="5" stroke="#C7F36B" stroke-width="1.2"/>
                    <circle cx="44" cy="12" r="5" stroke="#C7F36B" stroke-width="1.2"/>
                    <circle cx="12" cy="44" r="5" stroke="#C7F36B" stroke-width="1.2"/>
                    <circle cx="44" cy="44" r="5" stroke="#C7F36B" stroke-width="1.2"/>
                  </svg>
                </div>
                <div class="drone-sticks">
                  <div class="stick-pad">
                    <small>LEFT: THROTTLE / YAW</small>
                    <div class="stick-ring"><div class="stick-knob"></div></div>
                    <small style="color:#C7F36B;">Yaw +14°</small>
                  </div>
                  <div class="stick-pad">
                    <small>RIGHT: PITCH / ROLL</small>
                    <div class="stick-ring"><div class="stick-knob" style="transform:translate(0,0);background:#F7F7F4;"></div></div>
                    <small>Neutral Hold</small>
                  </div>
                </div>
              </div>
              <div class="drone-lesson-panel">
                <div>
                  <div style="font-family:var(--font-mono);font-size:0.64rem;color:#A6A6A1;text-transform:uppercase;">9-Screen Learning Journey</div>
                  <div style="font-size:0.9rem;font-weight:600;margin-top:4px;">Flight Fundamentals</div>
                  <div class="drone-steps-9" style="margin-top:0.65rem;">
                    <span class="drone-step-bar is-done"></span>
                    <span class="drone-step-bar is-done"></span>
                    <span class="drone-step-bar is-done"></span>
                    <span class="drone-step-bar is-current"></span>
                    <span class="drone-step-bar"></span>
                    <span class="drone-step-bar"></span>
                    <span class="drone-step-bar"></span>
                    <span class="drone-step-bar"></span>
                    <span class="drone-step-bar"></span>
                  </div>
                </div>
                <div style="display:grid;gap:0.4rem;font-size:0.72rem;">
                  <div style="display:flex;justify-content:space-between;padding:0.4rem 0.55rem;border-radius:6px;background:#262823;">
                    <span>01. Controller Mapping</span><span style="color:#C7F36B;">Done</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;padding:0.4rem 0.55rem;border-radius:6px;background:#262823;">
                    <span>02. Pre-Flight Check</span><span style="color:#C7F36B;">Done</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;padding:0.4rem 0.55rem;border-radius:6px;border:1px solid #C7F36B;background:#262823;">
                    <span>04. Hover &amp; Yaw Control</span><span style="color:#C7F36B;">Active</span>
                  </div>
                  ${isDetailed ? `
                  <div style="display:flex;justify-content:space-between;padding:0.4rem 0.55rem;border-radius:6px;background:#191A17;color:#A6A6A1;">
                    <span>05–09. Pitch, Roll &amp; Landing</span><span>Next</span>
                  </div>` : ''}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

    case 'ott-platform-admin-dashboard':
      return `
        <div class="mockup-frame" role="img" aria-label="OTT Platform Admin Dashboard interface preview showing role navigation, series and episode hierarchy, video QC, and ad management">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span>studio-ott.admin / content-pipeline</span>
            <span class="mockup-pill mockup-pill--lime">Role: Super Admin</span>
          </div>
          <div class="ott-ui">
            <div class="ott-sidebar">
              <div class="ott-nav-item is-active">Content &amp; Series</div>
              <div class="ott-nav-item">Video QC Queue</div>
              <div class="ott-nav-item">Access &amp; Roles</div>
              <div class="ott-nav-item">Subscriptions</div>
              <div class="ott-nav-item">Internal Ads</div>
              <div class="ott-nav-item">Notifications</div>
            </div>
            <div class="ott-main">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                <div>
                  <div style="font-family:var(--font-mono);font-size:0.62rem;color:#5E5E5A;text-transform:uppercase;">Series &rsaquo; Season 02 &rsaquo; Episodes</div>
                  <div style="font-size:0.88rem;font-weight:600;">Production Catalogue &amp; QC Gate</div>
                </div>
                <span class="mockup-pill">4K HLS Ready</span>
              </div>
              <div class="ott-table">
                <div class="ott-row ott-row--head">
                  <span>Asset / Hierarchy</span>
                  <span>Video QC</span>
                  <span>Publish Scope</span>
                </div>
                <div class="ott-row">
                  <span><strong>S02 E01</strong> — Pilot Cut</span>
                  <span><span class="mockup-pill mockup-pill--lime">QC Passed</span></span>
                  <span>SVOD + Pre-Roll Ad</span>
                </div>
                <div class="ott-row">
                  <span><strong>S02 E02</strong> — Director Cut</span>
                  <span><span class="mockup-pill">Transcoding</span></span>
                  <span>Scheduled Release</span>
                </div>
                <div class="ott-row">
                  <span><strong>Feature Film</strong> — Master</span>
                  <span><span class="mockup-pill mockup-pill--lime">Published</span></span>
                  <span>All Tiers + Push</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

    case 'ai-recruitment-workflow':
      return `
        <div class="mockup-frame" role="img" aria-label="AI Recruitment Workflow interface preview showing job description parsing, extracted skills, and hiring pipeline">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span>talent-flow.ai / pipeline / senior-product-designer</span>
            <span class="mockup-pill mockup-pill--lime">AI Extraction Active</span>
          </div>
          <div class="ai-recruit-ui">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;padding:0.5rem 0.65rem;background:#F7F7F4;border:1px solid rgba(23,23,23,0.1);border-radius:6px;font-size:0.72rem;">
              <span><strong>JD Criteria:</strong> Design Systems • SaaS UX • Prototyping</span>
              <span class="mockup-pill">Human-in-the-Loop Review</span>
            </div>
            <div class="recruit-columns">
              <div class="recruit-col">
                <div class="recruit-col__title"><span>Sourced</span><span>14</span></div>
                <div class="candidate-mini">
                  <strong>Candidate Profile A</strong>
                  <div class="candidate-mini__skills">
                    <span class="skill-chip-xs">Figma</span>
                    <span class="skill-chip-xs">B2B SaaS</span>
                  </div>
                </div>
                <div class="candidate-mini">
                  <strong>Candidate Profile B</strong>
                  <div class="candidate-mini__skills">
                    <span class="skill-chip-xs">UX Flows</span>
                    <span class="skill-chip-xs">Research</span>
                  </div>
                </div>
              </div>
              <div class="recruit-col">
                <div class="recruit-col__title"><span>Skill Matched</span><span>06</span></div>
                <div class="candidate-mini" style="border-color:#171717;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>Candidate Profile C</strong>
                    <span class="mockup-pill mockup-pill--lime" style="font-size:0.56rem;">JD Fit</span>
                  </div>
                  <div class="candidate-mini__skills">
                    <span class="skill-chip-xs">Design Tokens</span>
                    <span class="skill-chip-xs">AI UX</span>
                  </div>
                </div>
              </div>
              <div class="recruit-col">
                <div class="recruit-col__title"><span>Shortlisted</span><span>03</span></div>
                <div class="candidate-mini">
                  <strong>Candidate Profile D</strong>
                  <div class="candidate-mini__skills">
                    <span class="skill-chip-xs">Systems</span>
                    <span class="skill-chip-xs">Handoff</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

    case 'lms-gamification':
      return `
        <div class="mockup-frame" role="img" aria-label="LMS Gamification interface preview featuring five achievement badges and milestone progress bar">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span>learn-hub.edu / achievements-milestones</span>
            <span class="mockup-pill mockup-pill--lime">3 / 5 Unlocked</span>
          </div>
          <div class="lms-ui">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.74rem;">
              <strong>Learning Consistency &amp; Milestones</strong>
              <span style="font-family:var(--font-mono);font-size:0.65rem;color:#5E5E5A;">Track Progress: 64%</span>
            </div>
            <div class="lms-progress-track" aria-hidden="true">
              <div class="lms-progress-fill"></div>
            </div>
            <div class="lms-badges-row">
              <div class="lms-badge-card is-unlocked">
                <div class="lms-badge-icon">01</div>
                <div class="lms-badge-name">Learning Starter</div>
              </div>
              <div class="lms-badge-card is-unlocked">
                <div class="lms-badge-icon">02</div>
                <div class="lms-badge-name">Knowledge Seeker</div>
              </div>
              <div class="lms-badge-card is-unlocked">
                <div class="lms-badge-icon">03</div>
                <div class="lms-badge-name">Spark Performer</div>
              </div>
              <div class="lms-badge-card">
                <div class="lms-badge-icon">04</div>
                <div class="lms-badge-name">Fast Finisher</div>
              </div>
              <div class="lms-badge-card">
                <div class="lms-badge-icon">05</div>
                <div class="lms-badge-name">Learning Champion</div>
              </div>
            </div>
          </div>
        </div>
      `;

    case 'indian-potash-limited-ams':
      return `
        <div class="mockup-frame" role="img" aria-label="Indian Potash Limited Approval Management System preview showing approval queue and WCAG design token specifications">
          <div class="mockup-chrome">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span>ipl-ams.enterprise / approvals &amp; design-tokens</span>
            <span class="mockup-pill mockup-pill--lime">WCAG AA Verified</span>
          </div>
          <div class="ipl-ui">
            <div class="ipl-header-bar">
              <div>
                <div style="font-family:var(--font-mono);font-size:0.62rem;color:#5E5E5A;text-transform:uppercase;">Approval Queue</div>
                <div style="font-size:0.86rem;font-weight:600;">Department Request Workflows</div>
              </div>
              <div style="display:flex;gap:0.35rem;">
                <span class="mockup-pill">Pending</span>
                <span class="mockup-pill mockup-pill--lime">Approved</span>
              </div>
            </div>
            <div class="ipl-queues">
              <div class="ott-table">
                <div class="ott-row ott-row--head">
                  <span>Request ID</span>
                  <span>Department</span>
                  <span>Status</span>
                </div>
                <div class="ott-row">
                  <span><strong>REQ-2041</strong></span>
                  <span>Operations</span>
                  <span><span class="mockup-pill mockup-pill--lime">Approved</span></span>
                </div>
                <div class="ott-row">
                  <span><strong>REQ-2042</strong></span>
                  <span>Logistics</span>
                  <span><span class="mockup-pill">Under Review</span></span>
                </div>
                <div class="ott-row">
                  <span><strong>REQ-2043</strong></span>
                  <span>Finance</span>
                  <span><span class="mockup-pill">Pending Sign-off</span></span>
                </div>
              </div>
              <div class="ipl-token-card">
                <div style="font-family:var(--font-mono);font-size:0.6rem;text-transform:uppercase;color:#5E5E5A;">Design System Tokens</div>
                <div class="wcag-pair" style="background:#171717;color:#F7F7F4;">
                  <span>Ink / Paper</span><span>16.8:1 AAA</span>
                </div>
                <div class="wcag-pair" style="background:#C7F36B;color:#171717;">
                  <span>Accent / Ink</span><span>14.1:1 AAA</span>
                </div>
                <div class="wcag-pair" style="background:#FFFFFF;color:#171717;">
                  <span>Grid Base</span><span>8px Token</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

    default:
      return '';
  }
};
