export type ProjectStatus =
  | 'completed'
  | 'in-progress'
  | 'prototype'
  | 'archived'
  | 'finalist-project';

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  architecture: string[];
  verifiedHighlights: string[];
  statusNote: string;
}

export interface ProjectRecord {
  id: string;
  index: string;
  floppyLabel: string;
  floppyColor: string;
  featured: boolean;
  title: string;
  subtitle: string;
  stageLabel: string;
  status: ProjectStatus;
  roleLine: string;
  description: string;
  techStack: string[];
  /** Path to an authentic owner-supplied screenshot (e.g., '/images/projects/estatex.png'). Leave null until supplied. */
  image: string | null;
  imageAlt: string;
  /** Retro schematic details shown when no real screenshot is attached yet. */
  schematic: {
    windowTitle: string;
    moduleLine: string;
    nodes: string[];
  };
  githubUrl: string | null;
  liveDemoUrl: string | null;
  caseStudy: ProjectCaseStudy;
}

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Databases' | 'Tools & Platforms';
  icon: string;
  crtIcon: string;
  summary: string;
}

export interface SkillGroup {
  id: string;
  label: SkillItem['category'];
  items: SkillItem[];
}

export interface ExperienceEntry {
  id: string;
  period: string;
  organization: string;
  role: string;
  locationOrContext: string;
  summary: string;
  kind: 'experience' | 'achievement';
  linkedProjectId?: string;
}

export interface PlaygroundEntry {
  id: string;
  slot: string;
  title: string;
  statusLabel: string;
  description: string;
  cartridgeTone: string;
  accentTone: string;
  plannedFocus: string;
  configurableHint: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface PortfolioConfig {
  identity: {
    name: string;
    monogram: string;
    role: string;
    statusBadge: string;
    intro: string;
    locationNote: string;
    portraitImage: string | null;
    portraitAlt: string;
    aboutParagraphs: string[];
  };
  navigation: {
    items: NavItem[];
    resumeLabel: string;
    exploreDeskLabel: string;
    exitDeskLabel: string;
  };
  ctaLabels: {
    heroPrimary: string;
    heroSecondary: string;
    scrollCue: string;
    caseStudy: string;
    viewRepo: string;
    liveDemo: string;
    closeModal: string;
    backToTop: string;
  };
  sections: {
    work: {
      eyebrow: string;
      title: string;
      description: string;
    };
    moreWork: {
      title: string;
      description: string;
    };
    about: {
      eyebrow: string;
      title: string;
      windowTitle: string;
    };
    skills: {
      eyebrow: string;
      title: string;
      description: string;
      windowTitle: string;
    };
    experience: {
      eyebrow: string;
      title: string;
      description: string;
    };
    playground: {
      eyebrow: string;
      title: string;
      description: string;
      footerNote: string;
      inspectLabel: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
      availabilityNote: string;
    };
  };
  projects: ProjectRecord[];
  skills: SkillGroup[];
  experience: ExperienceEntry[];
  playground: PlaygroundEntry[];
  social: {
    github: {
      label: string;
      handle: string;
      url: string;
    };
    linkedin: {
      label: string;
      handle: string;
      url: string;
    };
  };
  contact: {
    /** Configure your verified email address here when ready to publish. */
    email: string | null;
    /** Configure a path (e.g. '/resume.pdf') or URL once your resume file is added to public/. */
    resumeUrl: string | null;
    emailHint: string;
    resumeHint: string;
  };
  footer: {
    copyrightYear: string;
    tagline: string;
  };
}

export const portfolioConfig: PortfolioConfig = {
  identity: {
    name: 'Sohan Bhandari',
    monogram: 'SB',
    role: 'Full-Stack Developer',
    statusBadge: 'Full-Stack Developer · Available for engineering roles',
    intro:
      'Full-Stack Developer building full-stack, AI-enabled, blockchain, and enterprise web applications.',
    locationNote: 'Open to software engineering roles & collaborations',
    portraitImage: '/images/profile-sohan.jpg',
    portraitAlt: 'Sohan Bhandari — monochrome retro Macintosh portrait',
    aboutParagraphs: [
      'I am Sohan Bhandari, a Full-Stack Developer focused on building reliable web applications with clean architecture and practical product engineering.',
      'Across personal builds and national hackathons—including reaching the finals of the Odoo x KAHE National Hackathon with a 16-module ERP system—I work across React, TypeScript, Node.js, Python, FastAPI, PostgreSQL, and emerging Web3 and AI tooling.',
    ],
  },
  navigation: {
    items: [
      { id: 'work', label: 'Work', href: '#work' },
      { id: 'about', label: 'About', href: '#about' },
      { id: 'playground', label: 'Playground', href: '#playground' },
      { id: 'contact', label: 'Contact', href: '#contact' },
    ],
    resumeLabel: 'Resume',
    exploreDeskLabel: 'Explore desk',
    exitDeskLabel: 'Exit desk',
  },
  ctaLabels: {
    heroPrimary: 'Explore the desk',
    heroSecondary: 'Selected work',
    scrollCue: 'Scroll to see the work',
    caseStudy: 'Case study',
    viewRepo: 'GitHub',
    liveDemo: 'Live demo',
    closeModal: 'Close',
    backToTop: 'Back to top',
  },
  sections: {
    work: {
      eyebrow: '01 / Selected Work',
      title: 'Selected work',
      description:
        'Core full-stack applications spanning blockchain crowdfunding, collaborative travel, interactive DSA learning, and music streaming.',
    },
    moreWork: {
      title: 'Additional projects',
      description:
        'Systems, hackathon architecture, and in-progress SaaS builds—kept transparent about implementation stage.',
    },
    about: {
      eyebrow: '02 / About',
      title: 'About',
      windowTitle: 'sohan.pict',
    },
    skills: {
      eyebrow: '03 / Technical Skills',
      title: 'Technical skills',
      description:
        'Core languages, frameworks, databases, and tooling used across full-stack engineering. Select any tag to inspect it in stack.app.',
      windowTitle: 'stack.app',
    },
    experience: {
      eyebrow: '04 / Experience & Achievements',
      title: 'Experience & achievements',
      description:
        'Software engineering internship and national hackathon milestones.',
    },
    playground: {
      eyebrow: '05 / Playground',
      title: 'Playground',
      description:
        'Five cartridge-inspired workshop slots reserved for future interactive experiments and technical demos.',
      footerNote:
        'Configurable experiment slots in src/config/portfolio.ts — replace each entry as modules are published.',
      inspectLabel: 'Inspect',
    },
    contact: {
      eyebrow: '06 / Contact',
      title: 'Contact',
      description:
        'Reach out directly by email, connect on LinkedIn or GitHub, or download my one-page PDF resume.',
      availabilityNote: 'Full-Stack Developer · Open to software engineering roles & collaborations',
    },
  },
  projects: [
    {
      id: 'estatex',
      index: '01',
      floppyLabel: 'ESTATEX',
      floppyColor: '#007070',
      featured: true,
      title: 'EstateX',
      subtitle: 'Blockchain Real Estate Crowdfunding Platform',
      stageLabel: 'Full-Stack · Web3',
      status: 'completed',
      roleLine: 'Full-Stack & Smart-Contract Concept',
      description:
        'A full-stack platform designed for blockchain-powered fractional property ownership and transparent crowdfunding workflows.',
      techStack: ['React', 'JavaScript', 'Node.js', 'Blockchain', 'REST APIs'],
      image: null,
      imageAlt: 'EstateX blockchain real estate crowdfunding architecture preview',
      schematic: {
        windowTitle: 'estatex.app — Architecture Preview',
        moduleLine: 'Fractional Property Ownership & Crowdfunding Flow',
        nodes: ['Property Registry', 'Fractional Shares', 'Wallet Ledger'],
      },
      githubUrl: 'https://github.com/Sohanbhandari',
      liveDemoUrl: null,
      caseStudy: {
        overview:
          'EstateX explores how real estate crowdfunding can support fractional property participation with transparent ownership records backed by blockchain workflows.',
        problem:
          'Traditional property investment requires high upfront capital and opaque manual record-keeping for shared ownership stakes.',
        architecture: [
          'React client interface for browsing property listings and inspecting allocation state.',
          'Node.js backend and REST API layer coordinating user requests and crowdfunding workflow state.',
          'Blockchain-oriented fractional ownership model for tracking property participation shares.',
        ],
        verifiedHighlights: [
          'Included from initial project inventory; verify exact implementation details against source repository.',
          'Screenshot, repository deep-link, live demo URL, and final status remain configurable in portfolio.ts.',
        ],
        statusNote: 'Starting inventory — confirm repository, screenshot, demo URL, and final status (completed / in progress / prototype / archived) before publishing.',
      },
    },
    {
      id: 'roamradar',
      index: '02',
      floppyLabel: 'ROAMRADAR',
      floppyColor: '#1e6b52',
      featured: true,
      title: 'RoamRadar',
      subtitle: 'Collaborative Travel Planning Platform',
      stageLabel: 'Full-Stack · Collaborative Web',
      status: 'completed',
      roleLine: 'Full-Stack Developer',
      description:
        'A collaborative, multi-city travel planning web application built for organizing itineraries and coordinating group trip details.',
      techStack: ['React', 'JavaScript', 'Node.js', 'PostgreSQL', 'REST APIs'],
      image: null,
      imageAlt: 'RoamRadar collaborative travel planning interface preview',
      schematic: {
        windowTitle: 'roamradar.app — Architecture Preview',
        moduleLine: 'Multi-City Itinerary & Group Coordination',
        nodes: ['Multi-City Routes', 'Shared Itinerary', 'Trip Sync'],
      },
      githubUrl: 'https://github.com/Sohanbhandari',
      liveDemoUrl: null,
      caseStudy: {
        overview:
          'RoamRadar streamlines multi-city trip planning so collaborators can structure destinations, schedules, and shared travel plans in one workspace.',
        problem:
          'Group trips often fragment across spreadsheets, chat threads, and disconnected map notes when coordinating multi-stop routes.',
        architecture: [
          'Interactive React UI for structuring multi-city stops and itinerary timelines.',
          'RESTful backend APIs managing collaborative trip state and itinerary updates.',
          'Relational data modeling for trips, stops, and participant coordination.',
        ],
        verifiedHighlights: [
          'Included from initial project inventory; verify exact implementation details against source repository.',
          'Authentic application screenshot, repository deep-link, live demo URL, and final status configurable in portfolio.ts.',
        ],
        statusNote: 'Starting inventory — confirm repository, screenshot, demo URL, and final status before publishing.',
      },
    },
    {
      id: 'stackveda',
      index: '03',
      floppyLabel: 'STACKVEDA',
      floppyColor: '#b35c1e',
      featured: true,
      title: 'StackVeda',
      subtitle: 'DSA Learning Platform',
      stageLabel: 'Full-Stack · EdTech',
      status: 'completed',
      roleLine: 'Full-Stack Developer',
      description:
        'An interactive Data Structures and Algorithms (DSA) learning platform built to make core computer science concepts structured and approachable.',
      techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
      image: null,
      imageAlt: 'StackVeda interactive DSA learning platform preview',
      schematic: {
        windowTitle: 'stackveda.app — Architecture Preview',
        moduleLine: 'Interactive Data Structures & Algorithms Workspace',
        nodes: ['Topic Tracks', 'DSA Visuals', 'Practice Flow'],
      },
      githubUrl: 'https://github.com/Sohanbhandari',
      liveDemoUrl: null,
      caseStudy: {
        overview:
          'StackVeda brings structured Data Structures and Algorithms study into a cohesive web application tailored for learners practicing foundational CS patterns.',
        problem:
          'Students learning DSA often struggle to connect abstract algorithm explanations with structured problem-solving progression.',
        architecture: [
          'Component-driven React frontend organizing topics, concept walkthroughs, and study flows.',
          'Backend API and structured persistence for curriculum modules and learner progress.',
          'Clean monospace and visual hierarchy aimed at focused technical study.',
        ],
        verifiedHighlights: [
          'Included from initial project inventory; verify exact implementation details against source repository.',
          'Authentic screenshot, repository deep-link, live demo URL, and final status configurable in portfolio.ts.',
        ],
        statusNote: 'Starting inventory — confirm repository, screenshot, demo URL, and final status before publishing.',
      },
    },
    {
      id: 'sprinkster',
      index: '04',
      floppyLabel: 'SPRINKSTER',
      floppyColor: '#5c4b8a',
      featured: true,
      title: 'Sprinkster',
      subtitle: 'Music Streaming Web App',
      stageLabel: 'Frontend · Media UI',
      status: 'completed',
      roleLine: 'Full-Stack / Frontend Developer',
      description:
        'A responsive music streaming web application focused on clean playback controls, track discovery, and fluid media browsing.',
      techStack: ['React', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
      image: null,
      imageAlt: 'Sprinkster responsive music streaming web application preview',
      schematic: {
        windowTitle: 'sprinkster.app — Architecture Preview',
        moduleLine: 'Responsive Audio Playback & Library Interface',
        nodes: ['Track Browser', 'Audio Deck', 'Queue State'],
      },
      githubUrl: 'https://github.com/Sohanbhandari',
      liveDemoUrl: null,
      caseStudy: {
        overview:
          'Sprinkster delivers a responsive browser-based music streaming experience with persistent playback controls and intuitive track navigation.',
        problem:
          'Web media interfaces need responsive state synchronization between track selection, queue management, and continuous audio playback across screen sizes.',
        architecture: [
          'Responsive React UI pairing browse views with a persistent player bar.',
          'Client-side playback state orchestration for play/pause, track switching, and queue progress.',
          'Adaptive layout tested across desktop and mobile viewports.',
        ],
        verifiedHighlights: [
          'Included from initial project inventory; verify exact implementation details against source repository.',
          'Authentic screenshot, repository deep-link, live demo URL, and final status configurable in portfolio.ts.',
        ],
        statusNote: 'Starting inventory — confirm repository, screenshot, demo URL, and final status before publishing.',
      },
    },
    {
      id: 'gps-finder',
      index: '05',
      floppyLabel: 'GPS FINDER',
      floppyColor: '#2d5a7b',
      featured: false,
      title: 'GPS Finder',
      subtitle: 'GPS Vehicle Tracking System',
      stageLabel: 'Full-Stack · Telemetry',
      status: 'completed',
      roleLine: 'Full-Stack Developer',
      description:
        'A GPS vehicle tracking system built to monitor vehicle coordinates, route status, and location telemetry.',
      techStack: ['JavaScript', 'React', 'Node.js', 'REST APIs', 'PostgreSQL'],
      image: null,
      imageAlt: 'GPS Finder vehicle tracking system preview',
      schematic: {
        windowTitle: 'gps-finder.sys — Architecture Preview',
        moduleLine: 'Vehicle Coordinate Telemetry & Status Feed',
        nodes: ['GPS Telemetry', 'Route Monitor', 'Vehicle Registry'],
      },
      githubUrl: 'https://github.com/Sohanbhandari',
      liveDemoUrl: null,
      caseStudy: {
        overview:
          'GPS Finder centralizes vehicle location telemetry and operational status tracking into a web dashboard.',
        problem:
          'Monitoring distributed vehicles requires reliable coordinate ingestion and clear status presentation without clutter.',
        architecture: [
          'Backend endpoints structured to ingest and serve vehicle coordinate updates.',
          'Dashboard UI presenting active vehicle status and route location state.',
          'Database storage for vehicle records and location history.',
        ],
        verifiedHighlights: [
          'Included from initial project inventory; verify exact telemetry stack, screenshot, and repository URL before publishing.',
        ],
        statusNote: 'Starting inventory — confirm repository, screenshot, demo URL, and final status before publishing.',
      },
    },
    {
      id: 'odoo-kahe-erp',
      index: '06',
      floppyLabel: 'ODOO ERP',
      floppyColor: '#8c3b32',
      featured: false,
      title: 'Odoo x KAHE National Hackathon',
      subtitle: '16-Module ERP System — Finalist Achievement',
      stageLabel: 'Finalist · 16-Module ERP',
      status: 'finalist-project',
      roleLine: 'National Hackathon Finalist · Full-Stack',
      description:
        'Finalist build at the Odoo x KAHE National Hackathon: a 16-module ERP system engineered with FastAPI, React, and PostgreSQL.',
      techStack: ['FastAPI', 'Python', 'React', 'PostgreSQL', 'Odoo'],
      image: null,
      imageAlt: 'Odoo x KAHE National Hackathon 16-module ERP preview',
      schematic: {
        windowTitle: 'erp-16mod.sys — Finalist Build',
        moduleLine: 'Odoo x KAHE National Hackathon · 16-Module ERP',
        nodes: ['FastAPI Core', '16 ERP Modules', 'PostgreSQL Schema'],
      },
      githubUrl: 'https://github.com/Sohanbhandari',
      liveDemoUrl: null,
      caseStudy: {
        overview:
          'Built for the Odoo x KAHE National Hackathon, reaching the finalist stage with a modular 16-module Enterprise Resource Planning system.',
        problem:
          'Enterprise workflows span inventory, operations, billing, and administration that often break down when modules are tightly coupled or inconsistent.',
        architecture: [
          'FastAPI Python backend exposing clean REST endpoints across 16 interconnected ERP modules.',
          'React frontend unifying operational workflows under a consistent administrative interface.',
          'PostgreSQL relational schema modeling cross-module ERP entities and transactions.',
        ],
        verifiedHighlights: [
          'Odoo x KAHE National Hackathon Finalist.',
          '16-module ERP architecture powered by FastAPI, React, and PostgreSQL.',
        ],
        statusNote: 'Verified finalist achievement; repository link configurable.',
      },
    },
    {
      id: 'multi-tenant-lms',
      index: '07',
      floppyLabel: 'COACH SAAS',
      floppyColor: '#5c554d',
      featured: false,
      title: 'Multi-Tenant Learning & Coaching SaaS',
      subtitle: 'Multi-Organization LMS Architecture (In Progress)',
      stageLabel: 'In Progress · Scaffold Stage',
      status: 'in-progress',
      roleLine: 'Architect & Full-Stack Developer',
      description:
        'Currently in active scaffold stage: a multi-tenant learning and coaching SaaS designed for isolated institute workspaces, cohorts, and curriculum delivery.',
      techStack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Supabase'],
      image: null,
      imageAlt: 'Multi-Tenant Learning and Coaching SaaS scaffold preview',
      schematic: {
        windowTitle: 'tenant-lms.dev — Scaffold Stage',
        moduleLine: 'Status: In Progress / Architecture Scaffold',
        nodes: ['Tenant Isolation', 'Cohort Engine', 'Course Delivery'],
      },
      githubUrl: 'https://github.com/Sohanbhandari',
      liveDemoUrl: null,
      caseStudy: {
        overview:
          'An ongoing multi-tenant SaaS architecture designed around isolated coaching and learning workspaces.',
        problem:
          'Training organizations need clean tenant boundaries for cohorts, assignments, and learner portals without spinning up separate deployments.',
        architecture: [
          'Multi-tenant data isolation pattern planned on PostgreSQL / Supabase.',
          'Modular workspace shell for organizations, facilitators, and learners.',
          'API-first service scaffold separating auth, tenant context, and learning modules.',
        ],
        verifiedHighlights: [
          'Explicitly in progress / scaffold stage — no exaggerated completion claims.',
        ],
        statusNote: 'In progress / scaffold stage.',
      },
    },
  ],
  skills: [
    {
      id: 'frontend',
      label: 'Frontend',
      items: [
        {
          name: 'React',
          category: 'Frontend',
          icon: '/images/skills/react.png',
          crtIcon: '/images/skills/react-crt.png',
          summary:
            'Component architecture, stateful interfaces, hooks, and interactive product dashboards across full-stack builds.',
        },
        {
          name: 'TypeScript',
          category: 'Frontend',
          icon: '/images/skills/typescript.png',
          crtIcon: '/images/skills/typescript-crt.png',
          summary:
            'Strict static typing, discriminated unions, and maintainable application contracts.',
        },
        {
          name: 'JavaScript',
          category: 'Frontend',
          icon: '/images/skills/javascript.png',
          crtIcon: '/images/skills/javascript-crt.png',
          summary:
            'Core ES2020+ language fundamentals taught and applied across browser and server environments.',
        },
        {
          name: 'HTML5',
          category: 'Frontend',
          icon: '/images/skills/html5.png',
          crtIcon: '/images/skills/html5-crt.png',
          summary:
            'Semantic document landmarks, accessible forms, and standards-compliant markup.',
        },
        {
          name: 'CSS3',
          category: 'Frontend',
          icon: '/images/skills/css3.png',
          crtIcon: '/images/skills/css3-crt.png',
          summary:
            'Responsive Grid/Flexbox layouts, custom properties, and motion-safe styling.',
        },
        {
          name: 'Tailwind CSS',
          category: 'Frontend',
          icon: '/images/skills/tailwind.png',
          crtIcon: '/images/skills/tailwind-crt.png',
          summary:
            'Design-token driven utility styling for rapid, consistent UI systems.',
        },
      ],
    },
    {
      id: 'backend',
      label: 'Backend',
      items: [
        {
          name: 'Node.js',
          category: 'Backend',
          icon: '/images/skills/nodejs.png',
          crtIcon: '/images/skills/nodejs-crt.png',
          summary:
            'Server-side JavaScript services, API routing, and full-stack application backends.',
        },
        {
          name: 'Python',
          category: 'Backend',
          icon: '/images/skills/python.png',
          crtIcon: '/images/skills/python-crt.png',
          summary:
            'Backend engineering, data workflows, and API services powering ERP and AI projects.',
        },
        {
          name: 'FastAPI',
          category: 'Backend',
          icon: '/images/skills/fastapi.png',
          crtIcon: '/images/skills/fastapi-crt.png',
          summary:
            'High-clarity typed Python APIs used to power the 16-module Odoo x KAHE ERP system.',
        },
        {
          name: 'REST APIs',
          category: 'Backend',
          icon: '/images/skills/rest-apis.png',
          crtIcon: '/images/skills/rest-apis-crt.png',
          summary:
            'Resource modeling, validation, authentication boundaries, and API instruction.',
        },
      ],
    },
    {
      id: 'databases',
      label: 'Databases',
      items: [
        {
          name: 'PostgreSQL',
          category: 'Databases',
          icon: '/images/skills/postgresql.png',
          crtIcon: '/images/skills/postgresql-crt.png',
          summary:
            'Relational schema design, multi-module ERP data modeling, and query optimization.',
        },
        {
          name: 'Supabase',
          category: 'Databases',
          icon: '/images/skills/supabase.png',
          crtIcon: '/images/skills/supabase-crt.png',
          summary:
            'Managed Postgres workflows, auth integration, and multi-tenant data prototypes.',
        },
      ],
    },
    {
      id: 'tools',
      label: 'Tools & Platforms',
      items: [
        {
          name: 'Git',
          category: 'Tools & Platforms',
          icon: '/images/skills/git.png',
          crtIcon: '/images/skills/git-crt.png',
          summary:
            'Branching, history inspection, and clean version-control workflows across projects.',
        },
        {
          name: 'GitHub',
          category: 'Tools & Platforms',
          icon: '/images/skills/github.png',
          crtIcon: '/images/skills/github-crt.png',
          summary:
            'Repository hosting, pull-request reviews, and collaborative project delivery.',
        },
        {
          name: 'Vercel',
          category: 'Tools & Platforms',
          icon: '/images/skills/vercel.png',
          crtIcon: '/images/skills/vercel-crt.png',
          summary:
            'Frontend and full-stack web application deployment workflows.',
        },
        {
          name: 'Odoo',
          category: 'Tools & Platforms',
          icon: '/images/skills/odoo.png',
          crtIcon: '/images/skills/odoo-crt.png',
          summary:
            'ERP module concepts and business workflow architecture explored in the KAHE National Hackathon.',
        },
        {
          name: 'Blockchain',
          category: 'Tools & Platforms',
          icon: '/images/skills/blockchain.png',
          crtIcon: '/images/skills/blockchain-crt.png',
          summary:
            'Fractional ownership and decentralized crowdfunding workflows explored in EstateX.',
        },
      ],
    },
  ],
  experience: [
    {
      id: 'heagel-intern',
      period: 'Feb 2026 – May 2026',
      organization: 'Heagel',
      role: 'Software Developer Intern',
      locationOrContext: 'Internship',
      summary:
        'Contributed to technical research initiatives, structured data analysis, and engineering documentation.',
      kind: 'experience',
    },
    {
      id: 'odoo-kahe-finalist',
      period: 'June 2026',
      organization: 'Odoo x KAHE National Hackathon',
      role: 'Finalist Achievement',
      locationOrContext: '16-Module ERP System',
      summary:
        'Reached the finalist stage by building a 16-module ERP system covering Sales, Purchase, BoM, Manufacturing, Inventory, and Audit Logs using FastAPI, React, and PostgreSQL.',
      kind: 'achievement',
      linkedProjectId: 'odoo-kahe-erp',
    },
  ],
  playground: [
    {
      id: 'slot-01',
      slot: 'SLOT 01',
      title: 'CRT & Dither Lab',
      statusLabel: 'Placeholder Slot',
      description: 'Reserved slot for WebGL shader and CRT display experiments.',
      cartridgeTone: '#1b4d4d',
      accentTone: '#5fb8b8',
      plannedFocus: 'Interactive canvas & CRT post-processing notes',
      configurableHint: 'Edit entry in src/config/portfolio.ts -> playground[0]',
    },
    {
      id: 'slot-02',
      slot: 'SLOT 02',
      title: 'API & FastAPI Sandbox',
      statusLabel: 'Placeholder Slot',
      description: 'Reserved slot for REST endpoint and schema validation demos.',
      cartridgeTone: '#2c4a38',
      accentTone: '#7cc69b',
      plannedFocus: 'REST API patterns & schema validation demos',
      configurableHint: 'Edit entry in src/config/portfolio.ts -> playground[1]',
    },
    {
      id: 'slot-03',
      slot: 'SLOT 03',
      title: 'DSA Visual Sandbox',
      statusLabel: 'Placeholder Slot',
      description: 'Reserved slot for algorithm step-throughs paired with StackVeda.',
      cartridgeTone: '#543b24',
      accentTone: '#f3c77a',
      plannedFocus: 'Trees, graphs, and traversal state stepping',
      configurableHint: 'Edit entry in src/config/portfolio.ts -> playground[2]',
    },
    {
      id: 'slot-04',
      slot: 'SLOT 04',
      title: 'Agentic Workflow Lab',
      statusLabel: 'Placeholder Slot',
      description: 'Reserved slot for structured tool-calling workflow prototypes.',
      cartridgeTone: '#3c3154',
      accentTone: '#b4a5e8',
      plannedFocus: 'Prompt pipelines & deterministic state inspection',
      configurableHint: 'Edit entry in src/config/portfolio.ts -> playground[3]',
    },
    {
      id: 'slot-05',
      slot: 'SLOT 05',
      title: 'Workshop Audio & UI',
      statusLabel: 'Placeholder Slot',
      description: 'Reserved slot for tactile System 7 widgets and audio controls.',
      cartridgeTone: '#4d2b2b',
      accentTone: '#e69b93',
      plannedFocus: 'Tactile System 7 widgets & keyboard-first interactions',
      configurableHint: 'Edit entry in src/config/portfolio.ts -> playground[4]',
    },
  ],
  social: {
    github: {
      label: 'GitHub',
      handle: 'github.com/Sohanbhandari',
      url: 'https://github.com/Sohanbhandari',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'in/sohan-bhandari-90b6912b1',
      url: 'https://www.linkedin.com/in/sohan-bhandari-90b6912b1',
    },
  },
  contact: {
    email: 'sohanvinodbhandari@gmail.com',
    resumeUrl: '/Sohan_Bhandari_Resume.pdf',
    emailHint:
      'Direct email is configurable in src/config/portfolio.ts (contact.email).',
    resumeHint:
      'Resume PDF hosted at public/Sohan_Bhandari_Resume.pdf.',
  },
  footer: {
    copyrightYear: '2026',
    tagline: 'Late-90s workshop desk · Scroll to explore or click the Macintosh',
  },
};
