/**
 * SANJEET — PORTFOLIO DATA & CONFIGURATION
 * Single source of truth for contact details, experience slots,
 * selected works, and all 16-section case studies.
 *
 * NOTE ON DOCUMENTATION INTEGRITY:
 * Empirical research findings, business metrics, user feedback, and
 * post-launch outcomes are intentionally separated into `docSlot` fields
 * so they can be populated directly from actual project documentation
 * without fabricating unverified claims.
 */

window.PORTFOLIO_CONFIG = {
  designerName: 'Sanjeet',
  title: 'UI/UX & Product Designer',
  experienceSummary: '3+ Years of Experience',
  availability: 'Open to exciting opportunities',
  resumePath: 'assets/Sanjeet-Resume.pdf',
  resumeFileName: 'Sanjeet-Product-Designer-Resume.pdf',
  contact: {
    email: '[Add your professional email]',
    emailHref: '', // Set to 'mailto:you@domain.com' once email is added
    linkedinLabel: '[Add your LinkedIn URL]',
    linkedinHref: '', // Set to 'https://linkedin.com/in/...'
    behanceLabel: '[Add your Behance URL]',
    behanceHref: '' // Set to 'https://behance.net/...'
  },
  experienceTimeline: [
    {
      positioning: 'UI/UX Designer / Product Designer — 3+ years of experience',
      company: '[Company Name]',
      jobTitle: 'UI/UX Designer / Product Designer',
      duration: '[Employment Duration — e.g., Month Year – Present]',
      location: '[Location / Remote]',
      responsibilities:
        '[Add responsibilities from your CV — e.g., end-to-end UX research, interaction flows, high-fidelity UI, and developer handoff]',
      contributions:
        '[Add key contributions from actual project documentation]',
      selectedProjects: [
        'Drone Learning Experience',
        'OTT Platform Admin Dashboard',
        'AI Recruitment Workflow',
        'LMS Gamification',
        'Indian Potash Limited Approval Management System'
      ]
    },
    {
      positioning: 'Previous Role / Freelance & Product Design',
      company: '[Company / Studio Name]',
      jobTitle: '[Job Title]',
      duration: '[Employment Duration]',
      location: '[Location]',
      responsibilities:
        '[Populate from work history]',
      contributions:
        '[Populate verified contributions]',
      selectedProjects: ['[Selected Projects]']
    }
  ]
};

window.PORTFOLIO_PROJECTS = [
  {
    id: 'drone-learning-experience',
    number: '01',
    featured: true,
    title: 'Drone Learning Experience',
    category: 'EdTech / Interactive Learning / Product Design',
    filterGroup: 'edtech',
    role: 'Product Designer — End-to-End UX & Interaction Design',
    dateLabel: 'Case Study 01 • EdTech',
    shortDesc:
      'An interactive drone-learning experience designed to help first-time drone users understand flight controls, navigation, and fundamental flying operations through guided, hands-on learning.',
    highlights: [
      'User research',
      'Beginner user challenges',
      'Learning objectives',
      'User personas',
      'Interactive controller experience',
      'Nine-screen learning journey',
      'Interaction design',
      'High-fidelity UI and prototyping'
    ],
    caseStudy: {
      overview:
        'A structured, interactive learning environment built to bridge the gap between unboxing a drone and confident first flight. Instead of passive video manuals, beginners practice pitch, roll, yaw, throttle, and safe landing mechanics inside a guided nine-screen progression.',
      background:
        'First-time drone pilots often experience anxiety around dual-stick controls, spatial orientation, and hardware damage during initial flights. Traditional quick-start booklets separate controller diagrams from real-time feedback, creating high cognitive load before takeoff.',
      problemStatement:
        'Beginners struggle to translate abstract controller stick labels into safe physical maneuvers, leading to hesitation, control confusion, and avoidable early flight errors.',
      designChallenge:
        'Design an approachable desktop learning interface that pairs an interactive virtual controller with progressive micro-lessons—teaching one flight concept at a time without overwhelming novice users.',
      researchDiscovery: {
        summary:
          'Discovery focused on mapping beginner friction points across pre-flight checks, stick axis orientation (Mode 2 throttle/yaw vs. pitch/roll), and sequential skill building.',
        bullets: [
          'Mapped beginner user challenges across orientation loss, dual-stick coordination, and emergency hover recovery.',
          'Defined explicit learning objectives per stage so each screen isolates one core flight maneuver.',
          'Evaluated how visual feedback pairs with tactile controller metaphors on desktop viewports.'
        ],
        docSlot:
          'Populate with primary user research notes, participant count, interview transcripts, and baseline usability test observations from project documentation.'
      },
      personas: [
        {
          name: 'First-Time Hobbyist Pilot',
          context: 'Curious beginner unboxing a consumer drone with zero prior RC flight experience.',
          needs: 'Clear visual feedback on stick movement, safe practice before outdoor flight, and bite-sized checkpoints.'
        },
        {
          name: 'Aspiring Aerial Creator',
          context: 'Photographer or videographer adding aerial shots to their toolkit.',
          needs: 'Predictable yaw/pan control, smooth altitude hold comprehension, and confident orientation habits.'
        }
      ],
      userFlow: [
        '01. Welcome & Safety Orientation',
        '02. Controller Anatomy',
        '03. Pre-Flight Checklist',
        '04. Throttle & Takeoff',
        '05. Hover Stability',
        '06. Pitch & Forward Flight',
        '07. Roll & Lateral Drift',
        '08. Yaw & Orientation',
        '09. Controlled Landing'
      ],
      informationArchitecture:
        'A linear nine-screen learning architecture anchored by three persistent zones: top progress & objective indicator, central flight viewport with telemetry cues, and bottom/side interactive controller simulation.',
      wireframes:
        'Low-fidelity layout explorations tested splitting the viewport between a 60% flight stage and 40% controller HUD versus a unified overlay, ensuring learners never lose sight of stick movement while watching drone response.',
      designExploration:
        'Explored dark-cockpit telemetry styling paired with high-contrast lime directional vectors so flight axes remain legible over simulated terrain without visual clutter.',
      designSystem:
        'Built modular HUD tokens: high-contrast dark viewport surfaces, directional vector indicators, reusable controller stick components, step-progress bars, and accessible prompt banners.',
      finalUiCaption:
        'Interactive cockpit view pairing live dual-stick visualizers with the 9-step progressive learning strip.',
      interactionPrototype:
        'Interactive prototypes connect virtual stick drag/key states to immediate telemetry readouts, directional reticle shifts, and step-completion triggers across all nine screens.',
      decisionsRationale: [
        {
          decision: 'Nine-screen progressive breakdown instead of open sandbox first',
          rationale: 'Sequencing single-axis lessons prevents dual-stick overload for beginners and reinforces muscle memory before combining movements.'
        },
        {
          decision: 'High-contrast telemetry HUD paired with plain-language micro-prompts',
          rationale: 'Connects technical flight terms (pitch, yaw, roll, throttle) directly to observable motion.'
        }
      ],
      challengesSolutions: [
        {
          challenge: 'Explaining 3D spatial axes on a 2D desktop screen',
          solution: 'Combined synchronized stick-ring indicators with clear directional arrows inside the flight reticle.'
        },
        {
          challenge: 'Preventing drop-off across multi-step instructions',
          solution: 'Displayed a persistent 9-segment progress bar with immediate milestone confirmation per maneuver.'
        }
      ],
      outcomeLearnings: {
        summary:
          'Key architectural learning: pairing kinetic controller feedback directly beside concise learning objectives makes abstract flight physics concrete for beginners.',
        docSlot:
          'Populate with verified usability test completion rates, learner feedback quotes, and post-launch product metrics from project documentation.'
      }
    }
  },
  {
    id: 'ott-platform-admin-dashboard',
    number: '02',
    featured: false,
    title: 'OTT Platform Admin Dashboard',
    category: 'SaaS / Dashboard / Enterprise UX',
    filterGroup: 'saas',
    role: 'UI/UX Designer — Enterprise SaaS & Workflow Architecture',
    dateLabel: 'Case Study 02 • SaaS / Enterprise',
    shortDesc:
      'An end-to-end administration experience for a production-house OTT platform, covering content management, operations, subscriptions, marketing, notifications, and internal advertising.',
    highlights: [
      'Role-based access management',
      'Content management system',
      'Movie, series, season, and episode workflows',
      'Video processing and quality control',
      'Subscription management',
      'Internal ad management',
      'Notification management',
      'Complex administrative workflows'
    ],
    caseStudy: {
      overview:
        'A centralized operations and publishing console built for a production-house OTT platform, unifying multi-tier media ingestion, editorial scheduling, role-based governance, subscription tiers, internal ads, and audience notifications.',
      background:
        'Production-house OTT teams coordinate across content editors, transcoding/QC operators, marketing leads, and monetization managers. Fragmented admin tools create publishing delays and permission risks.',
      problemStatement:
        'Managing nested media hierarchies (movies, series, seasons, episodes) alongside video QC states, ad placements, and subscription entitlements in disconnected workflows increases operational errors.',
      designChallenge:
        'Organize high-density administrative operations into clear, role-aware modules with predictable hierarchical navigation and unmistakable publishing statuses.',
      researchDiscovery: {
        summary:
          'Workflow discovery mapped operational handoffs across content ingestion, encoding/QC verification, monetization configuration, and scheduled campaign launches.',
        bullets: [
          'Audited role-based permissions needed across Super Admin, Content Manager, QC Operator, and Marketing roles.',
          'Mapped parent-child dependencies across Series -> Season -> Episode publishing states.',
          'Structured transcoding and QC status indicators to prevent unverified assets from going live.'
        ],
        docSlot:
          'Populate with stakeholder interview insights, operational time-on-task findings, and internal team feedback from project documentation.'
      },
      personas: [
        {
          name: 'Content & Catalogue Manager',
          context: 'Uploads metadata, artwork, trailers, and manages release windows for movies and episodic series.',
          needs: 'Clear nested tree navigation and bulk episode status visibility.'
        },
        {
          name: 'Video QC & Operations Specialist',
          context: 'Monitors transcoding pipelines, audio tracks, subtitles, and playback readiness.',
          needs: 'Unambiguous processing states, error flags, and sign-off gates.'
        }
      ],
      userFlow: [
        'Role Sign-In & Scope Check',
        'Catalogue Select (Movie / Series)',
        'Season & Episode Structuring',
        'Media Upload & Transcoding',
        'Quality Control Gate',
        'Subscription & Ad Rules',
        'Notification & Publish'
      ],
      informationArchitecture:
        'Modular left-rail navigation grouped by operational domain: Access & Roles, Content Catalogue, Video QC Queue, Subscriptions, Internal Ads, and Notifications.',
      wireframes:
        'Table-plus-drawer wireframe patterns allowed operators to inspect episode QC details or ad schedules without losing context in deep catalogue lists.',
      designExploration:
        'Tested compact tabular density with scannable status pills and consistent action bars across all admin modules to reduce training overhead for cross-functional staff.',
      designSystem:
        'Standardized enterprise data tables, role-permission matrices, status badges (Queued, Processing, QC Passed, Published), modal confirmation patterns, and form validation tokens.',
      finalUiCaption:
        'Unified OTT Admin Console displaying role-scoped sidebar, series/episode publishing table, and QC readiness states.',
      interactionPrototype:
        'Prototyped hierarchical drill-down from Series overview to Season/Episode detail drawers, plus role-toggle previews and notification scheduling flows.',
      decisionsRationale: [
        {
          decision: 'Hierarchical breadcrumb + side-drawer editing for Series/Season/Episode',
          rationale: 'Preserves parent context while editing nested episodes without forcing deep multi-page backtracks.'
        },
        {
          decision: 'Explicit QC gate before publish toggle',
          rationale: 'Prevents incomplete transcodes or missing subtitle tracks from reaching subscribers.'
        }
      ],
      challengesSolutions: [
        {
          challenge: 'Unifying diverse operational modules (CMS, Ads, Subscriptions, Notifications) under one mental model',
          solution: 'Applied a single master-detail pattern, uniform filter bar, and consistent status taxonomy across every module.'
        },
        {
          challenge: 'Preventing accidental privilege escalation or premature publishing',
          solution: 'Built visual role-based access matrices and explicit confirmation checkpoints for destructive or live actions.'
        }
      ],
      outcomeLearnings: {
        summary:
          'Key design takeaway: consistency across table anatomy, status language, and nested hierarchy patterns dramatically lowers cognitive friction in multi-role enterprise SaaS.',
        docSlot:
          'Populate with verified publishing speed metrics, QC error reduction data, and stakeholder sign-off notes from project documentation.'
      }
    }
  },
  {
    id: 'ai-recruitment-workflow',
    number: '03',
    featured: false,
    title: 'AI Recruitment Workflow',
    category: 'AI Product / SaaS / Workflow Design',
    filterGroup: 'ai',
    role: 'Product Designer — AI Workflow & Pipeline UX',
    dateLabel: 'Case Study 03 • AI Product',
    shortDesc:
      'An AI-assisted recruitment workflow designed to streamline candidate sourcing, screening, evaluation, and hiring operations.',
    highlights: [
      'Recruitment automation',
      'Job description processing',
      'Candidate skill extraction',
      'Experience matching',
      'Candidate sourcing',
      'Application tracking',
      'Recruitment pipeline visualization'
    ],
    caseStudy: {
      overview:
        'An intelligent hiring workspace that assists recruiters from job description intake through automated skill extraction, transparent experience matching, candidate sourcing, and visual pipeline progression.',
      background:
        'Recruiting teams spend disproportionate time manually parsing unstructured resumes and cross-checking requirements against job descriptions, while opaque "black-box" AI scores erode recruiter trust.',
      problemStatement:
        'Recruiters need automation that accelerates screening and sourcing without hiding why a candidate matches—or fails to match—a role’s core requirements.',
      designChallenge:
        'Surface AI-extracted skills, experience alignment, and pipeline status in an explainable, human-in-the-loop workflow where recruiters retain full decision authority.',
      researchDiscovery: {
        summary:
          'Mapped the end-to-end hiring funnel from JD creation to shortlist review, identifying where explainability and manual override controls are essential.',
        bullets: [
          'Analyzed JD-to-resume comparison tasks to isolate must-have vs. nice-to-have skill signals.',
          'Identified recruiter skepticism toward single opaque match percentages without supporting evidence.',
          'Structured pipeline stages to keep sourced, screened, and shortlisted candidates scannable.'
        ],
        docSlot:
          'Populate with recruiter interviews, ATS workflow audit findings, and screening time benchmarks from project documentation.'
      },
      personas: [
        {
          name: 'Technical Recruiter',
          context: 'Screens high-volume applicant pools across multiple open engineering and product roles.',
          needs: 'Instant skill extraction tags, clear JD requirement alignment, and fast shortlist movement.'
        },
        {
          name: 'Hiring Manager',
          context: 'Reviews shortlisted candidates between product sprints.',
          needs: 'Concise experience summaries, pipeline visibility, and structured evaluation criteria.'
        }
      ],
      userFlow: [
        'Job Description Intake',
        'AI Requirement Parsing',
        'Candidate Sourcing & Import',
        'Skill Extraction & Matching',
        'Human Review & Override',
        'Pipeline Stage Tracking'
      ],
      informationArchitecture:
        'Split into three core views: Job & Criteria Setup, Explainable Candidate Evaluation Drawer (extracted skills + experience match breakdown), and Visual Pipeline Board.',
      wireframes:
        'Early wireframes tested list-only screening vs. Kanban pipeline columns paired with expandable skill-evidence cards.',
      designExploration:
        'Designed crisp, neutral candidate cards with lime accent highlights strictly reserved for verified skill matches and human-approved stage transitions.',
      designSystem:
        'Created AI-transparency components: extracted skill chips, JD requirement alignment badges, pipeline column containers, and human-override action controls.',
      finalUiCaption:
        'Recruitment pipeline view integrating automated skill extraction and transparent JD experience matching.',
      interactionPrototype:
        'Interactive flow covers pasting a job description, inspecting extracted criteria, filtering matched candidates, and advancing profiles across hiring stages.',
      decisionsRationale: [
        {
          decision: 'Show extracted skill evidence alongside match indicators',
          rationale: 'Supports human-in-the-loop confidence instead of forcing blind trust in an opaque AI score.'
        },
        {
          decision: 'Unified pipeline visualization with stage counts',
          rationale: 'Gives recruiters and hiring managers an immediate read on bottlenecks from sourcing to offer.'
        }
      ],
      challengesSolutions: [
        {
          challenge: 'Avoiding AI black-box bias or recruiter distrust',
          solution: 'Structured every match card around explicit JD-mapped skills and verifiable experience spans, with manual stage control.'
        },
        {
          challenge: 'Information overload on candidate cards',
          solution: 'Showed top matched skills and current stage at card level while placing full resume parsing in a focused side panel.'
        }
      ],
      outcomeLearnings: {
        summary:
          'Key takeaway: successful AI product UX treats automation as transparent decision support rather than opaque replacement.',
        docSlot:
          'Populate with verified time-to-shortlist data, recruiter satisfaction notes, and pilot outcomes from project documentation.'
      }
    }
  },
  {
    id: 'lms-gamification',
    number: '04',
    featured: false,
    title: 'LMS Gamification',
    category: 'EdTech / Gamification / UX Design',
    filterGroup: 'edtech',
    role: 'UI/UX Designer — Engagement Mechanics & Reward System',
    dateLabel: 'Case Study 04 • EdTech / Gamification',
    shortDesc:
      'An engaging learning management experience that encourages learning consistency through achievement systems, milestones, and progress-based rewards.',
    highlights: [
      'Achievement badges',
      'Learning milestones',
      'Progress visualization',
      'Engagement mechanics',
      'Reward systems',
      'Learning Starter',
      'Knowledge Seeker',
      'Spark Performer',
      'Fast Finisher',
      'Learning Champion'
    ],
    caseStudy: {
      overview:
        'A motivational layer inside a Learning Management System designed to encourage steady learning habits using structured milestones, visual progress tracking, and five purposeful achievement tiers.',
      background:
        'Self-paced digital learning platforms frequently see learner momentum dip after initial enrollment when progress feels invisible and completion milestones feel distant.',
      problemStatement:
        'Learners lack clear mid-journey feedback and meaningful recognition for consistent study habits, reducing sustained engagement.',
      designChallenge:
        'Introduce gamification mechanics that motivate consistency without turning the educational experience into noisy or distracting gimmickry.',
      researchDiscovery: {
        summary:
          'Explored intrinsic vs. extrinsic motivation loops to align badges directly with real learning behaviors: starting, exploring depth, maintaining momentum, finishing efficiently, and mastering tracks.',
        bullets: [
          'Defined five distinct behavioral milestones: Learning Starter, Knowledge Seeker, Spark Performer, Fast Finisher, and Learning Champion.',
          'Paired badge unlocks with transparent progress thresholds so learners always see what comes next.',
          'Kept visual hierarchy focused on course content first and rewards as reinforcing feedback.'
        ],
        docSlot:
          'Populate with learner engagement baseline data, cohort survey findings, and A/B test documentation from project records.'
      },
      personas: [
        {
          name: 'Self-Paced Upskiller',
          context: 'Completes modules before or after work hours.',
          needs: 'Clear short-term milestones and visible momentum across multi-week courses.'
        },
        {
          name: 'Cohort Participant',
          context: 'Progresses through structured curriculum checkpoints.',
          needs: 'Recognizable milestone badges and clear completion status.'
        }
      ],
      userFlow: [
        'Course Enrollment',
        'First Module (Learning Starter)',
        'Deep Exploration (Knowledge Seeker)',
        'Consistent Streak (Spark Performer)',
        'Timely Completion (Fast Finisher)',
        'Track Mastery (Learning Champion)'
      ],
      informationArchitecture:
        'Integrated milestone progress bar at dashboard header, badge progression drawer with locked/unlocked criteria, and subtle unlock feedback moments.',
      wireframes:
        'Wireframed progress widgets in both compact course-card view and expanded achievement shelf view to balance density and clarity.',
      designExploration:
        'Designed a cohesive 5-badge iconographic system: Learning Starter, Knowledge Seeker, Spark Performer, Fast Finisher, and Learning Champion—using restrained geometric emblems and lime unlock accents.',
      designSystem:
        'Defined locked vs. unlocked card states, progress bar tokens, milestone criteria tooltips, and celebration toast patterns.',
      finalUiCaption:
        'Achievement progression system featuring Learning Starter, Knowledge Seeker, Spark Performer, Fast Finisher, and Learning Champion.',
      interactionPrototype:
        'Prototyped module completion triggers updating the overall progress bar and unlocking the next milestone badge with clear criteria visibility.',
      decisionsRationale: [
        {
          decision: 'Five behavior-tied badges rather than arbitrary point inflation',
          rationale: 'Each badge—Learning Starter, Knowledge Seeker, Spark Performer, Fast Finisher, Learning Champion—maps to a specific, understandable learning milestone.'
        },
        {
          decision: 'Editorial restraint in reward UI',
          rationale: 'Keeps the LMS credible for serious learners while still feeling rewarding.'
        }
      ],
      challengesSolutions: [
        {
          challenge: 'Avoiding gamification fatigue or visual clutter',
          solution: 'Used clean monochrome locked states and selective electric lime highlights strictly for earned achievements.'
        },
        {
          challenge: 'Clarifying how each badge is earned',
          solution: 'Paired every badge card with explicit unlock criteria and current progress percentage.'
        }
      ],
      outcomeLearnings: {
        summary:
          'Key learning: transparent milestone criteria and restrained visual craft make gamification feel motivating rather than juvenile.',
        docSlot:
          'Populate with verified module completion rates, retention figures, and learner feedback from project documentation.'
      }
    }
  },
  {
    id: 'indian-potash-limited-ams',
    number: '05',
    featured: false,
    title: 'Indian Potash Limited Approval Management System',
    category: 'Enterprise UX / Dashboard / Design Systems',
    filterGroup: 'saas',
    role: 'UI/UX Designer — Enterprise Dashboard & Design System',
    dateLabel: 'Case Study 05 • Enterprise UX & Design Systems',
    shortDesc:
      'A structured enterprise approval-management interface designed around operational clarity, consistency, accessibility, and efficient administrative workflows.',
    highlights: [
      'Enterprise dashboard UX',
      'Design system',
      'Typography and color tokens',
      'Layout and spacing guidelines',
      'Accessibility considerations',
      'WCAG compliance'
    ],
    caseStudy: {
      overview:
        'An enterprise approval-management dashboard and foundational design system created for Indian Potash Limited workflows—prioritizing operational clarity, consistent multi-level approvals, and WCAG-compliant accessibility.',
      background:
        'Large-scale enterprise operations rely on multi-tier request routing, audit trails, and timely sign-offs across departments. Inconsistent UI patterns and low-contrast tables slow down daily administrative reviews.',
      problemStatement:
        'Approvers need an uncluttered, high-legibility interface to inspect pending requests, verify supporting details, and act quickly with full confidence in status and auditability.',
      designChallenge:
        'Establish both an efficient enterprise approval workflow and a disciplined design system (typography, color tokens, spacing rules, and WCAG-compliant contrast pairs) that scales reliably.',
      researchDiscovery: {
        summary:
          'Analyzed multi-level approval queues, status transitions (Pending, Under Review, Approved, Returned), and accessibility standards required for daily enterprise use.',
        bullets: [
          'Mapped request intake, reviewer queue prioritization, and audit-trail inspection needs.',
          'Audited color pairings and text scales against WCAG AA/AAA contrast guidelines.',
          'Standardized spacing and layout grids for dense administrative tables and detail views.'
        ],
        docSlot:
          'Populate with stakeholder workflow walkthrough notes, accessibility audit reports, and internal reviewer feedback from project documentation.'
      },
      personas: [
        {
          name: 'Department Approver',
          context: 'Reviews dozens of operational and procurement approval requests daily.',
          needs: 'Fast queue filtering, unmistakable status indicators, and zero ambiguity on action buttons.'
        },
        {
          name: 'System & Design Maintainer',
          context: 'Implements and extends enterprise modules with engineering teams.',
          needs: 'Clear typography tokens, color contrast specs, and spacing guidelines.'
        }
      ],
      userFlow: [
        'Approval Queue Overview',
        'Priority & Status Filtering',
        'Request Detail Inspection',
        'Audit Trail Verification',
        'Approve / Return with Remarks',
        'Logged Confirmation'
      ],
      informationArchitecture:
        'Structured around an overview queue with status tabs, scannable request rows, a structured detail & attachment panel, and an explicit approval action footer.',
      wireframes:
        'Tested full-page detail navigation against split-pane queue + detail views to minimize context switching for high-volume approvers.',
      designExploration:
        'Evaluated high-legibility tabular typography, strict 8px spacing multiples, and accessible status color combinations that remain distinguishable without relying on color alone.',
      designSystem:
        'Documented typography hierarchy, semantic color tokens, 8px layout & spacing grid, component states (default, hover, focus, disabled), and WCAG contrast pairs.',
      finalUiCaption:
        'Approval queue interface paired with documented typography, spacing, and WCAG contrast token specifications.',
      interactionPrototype:
        'Prototyped queue filtering, keyboard-navigable table rows, request inspection, and confirmation modals with mandatory remarks for returned items.',
      decisionsRationale: [
        {
          decision: 'WCAG-compliant contrast and icon+label status pairing',
          rationale: 'Ensures administrative statuses remain accessible to users with color-vision deficiencies and varied monitor setups.'
        },
        {
          decision: 'Tokenized spacing and typography system',
          rationale: 'Eliminates visual drift across enterprise modules and speeds up developer handoff.'
        }
      ],
      challengesSolutions: [
        {
          challenge: 'Balancing high information density with calm visual clarity',
          solution: 'Enforced consistent 8px grid rhythm, tabular numerals, and clear typographic hierarchy.'
        },
        {
          challenge: 'Ensuring accessibility across status badges and interactive controls',
          solution: 'Paired every semantic color token with verified contrast ratios, crisp borders, and clear text labels.'
        }
      ],
      outcomeLearnings: {
        summary:
          'Key learning: investing early in accessible design tokens and spacing governance pays immediate dividends in enterprise clarity and engineering consistency.',
        docSlot:
          'Populate with verified approval turnaround metrics, WCAG audit scores, and engineering adoption notes from project documentation.'
      }
    }
  }
];

window.ADDITIONAL_PROJECTS_SLOTS = [
  {
    tag: 'Upcoming / Client Work',
    title: 'Design Systems & Token Architecture Exploration',
    note: 'Open slot for additional product documentation and visual experiments.'
  },
  {
    tag: 'AI Exploration',
    title: 'Generative UI & Adaptive Workspace Patterns',
    note: 'Open slot for interactive prototypes and prompt-driven interface studies.'
  },
  {
    tag: 'Freelance / Archive',
    title: 'Selected Client & Product Collaborations',
    note: 'Ready to add NDA-cleared case studies and product snapshots.'
  }
];
