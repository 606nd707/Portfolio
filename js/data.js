/* ============================================================
   js/data.js — Centralized Content Store for Shaine J Anson
   Edit this file to update skills, projects, timeline, moodboard
   entries, or contact placeholders without touching layout code.
   ============================================================ */

window.PORTFOLIO_DATA = {
  roles: [
    'IT Student',
    'Aspiring Software Developer',
    'Creative Thinker',
    'Problem Solver',
    'Lifelong Learner'
  ],

  traits: {
    teaching:
      'Breaking down intimidating topics into calm, intuitive stories that finally click.',
    mentoring:
      'Encouraging peers with patience, clarity, and honest feedback so everyone grows together.',
    art:
      'Finding beauty in light, balance, color, and sketching concepts before a single line of code.',
    english:
      'Using precise, expressive language to articulate ideas with warmth, rhythm, and confidence.',
    leadership:
      'Bringing people into shared alignment with empathy, calm decision-making, and creative vision.',
    communication:
      'Bridging technical depth and human understanding across classrooms, teams, and presentations.'
  },

  /* Interactive glowing skill orbs — qualitative only, NO percentages */
  skills: [
    {
      id: 'c',
      name: 'C',
      glyph: 'C',
      domain: 'Foundational Programming',
      orbitRing: 1,
      startAngle: 20,
      accent: '#9ec5ff',
      glow: 'rgba(110, 198, 255, 0.45)',
      description:
        'My starting constellation for understanding how software speaks closely to hardware—memory, pointers, control flow, and disciplined logical thinking.',
      focus: ['Structured Logic', 'Pointers & Memory', 'Modular Functions', 'Core Algorithms'],
      links: ['ds', 'python']
    },
    {
      id: 'python',
      name: 'Python',
      glyph: 'Py',
      domain: 'Expressive Problem Solving',
      orbitRing: 1,
      startAngle: 200,
      accent: '#c8b6ff',
      glow: 'rgba(200, 182, 255, 0.5)',
      description:
        'Where ideas turn swiftly into readable experiments. I love Python for its clarity, clean syntax, and natural fit for exploring logic and automation.',
      focus: ['Clean Syntax', 'Problem Solving', 'Scripting Ideas', 'Algorithm Practice'],
      links: ['c', 'ds', 'sql']
    },
    {
      id: 'html',
      name: 'HTML',
      glyph: 'H5',
      domain: 'Web Architecture',
      orbitRing: 2,
      startAngle: 310,
      accent: '#dfd4ff',
      glow: 'rgba(223, 212, 255, 0.48)',
      description:
        'The semantic backbone of every digital space I craft—structuring meaningful, accessible content that stands strong across screens and assistive tools.',
      focus: ['Semantic Markup', 'Accessibility', 'Document Flow', 'Clean Structure'],
      links: ['css', 'js']
    },
    {
      id: 'css',
      name: 'CSS',
      glyph: 'C3',
      domain: 'Atmosphere & Design',
      orbitRing: 2,
      startAngle: 75,
      accent: '#a99dff',
      glow: 'rgba(169, 157, 255, 0.5)',
      description:
        'Where my artistic instinct meets engineering—painting with typography, layered lighting, glassmorphism, fluid grids, and gentle motion choreography.',
      focus: ['Fluid Layouts', 'Visual Storytelling', 'Motion & Keyframes', 'Responsive Design'],
      links: ['html', 'js']
    },
    {
      id: 'js',
      name: 'JavaScript',
      glyph: 'JS',
      domain: 'Interactive Worlds',
      orbitRing: 2,
      startAngle: 165,
      accent: '#7cd1ff',
      glow: 'rgba(110, 198, 255, 0.52)',
      description:
        'The spark that breathes life into interfaces—from reactive particles and DOM choreography to stateful interactions built cleanly in Vanilla JS.',
      focus: ['DOM Interaction', 'Event Choreography', 'Canvas Visuals', 'Modular Logic'],
      links: ['html', 'css', 'python']
    },
    {
      id: 'sql',
      name: 'SQL',
      glyph: 'SQL',
      domain: 'Data Inquiry',
      orbitRing: 3,
      startAngle: 35,
      accent: '#b8d8ff',
      glow: 'rgba(140, 190, 255, 0.45)',
      description:
        'Asking precise questions of structured data—crafting relational queries, joins, constraints, and thoughtful lookups that power real campus workflows.',
      focus: ['Relational Queries', 'Joins & Views', 'Constraints', 'Data Integrity'],
      links: ['dbms', 'python']
    },
    {
      id: 'ds',
      name: 'Data Structures',
      glyph: 'DS',
      domain: 'Algorithmic Thinking',
      orbitRing: 3,
      startAngle: 150,
      accent: '#d6c6ff',
      glow: 'rgba(200, 182, 255, 0.46)',
      description:
        'Choosing the right mental constellation for a problem—arrays, linked lists, stacks, queues, trees, and analyzing how structure shapes efficiency.',
      focus: ['Arrays & Lists', 'Stacks & Queues', 'Trees & Graphs', 'Complexity Intuition'],
      links: ['c', 'python', 'dbms']
    },
    {
      id: 'dbms',
      name: 'DBMS',
      glyph: 'DB',
      domain: 'Systems Design',
      orbitRing: 3,
      startAngle: 265,
      accent: '#8cbcff',
      glow: 'rgba(110, 175, 255, 0.46)',
      description:
        'Designing dependable data ecosystems—normalization, ER modeling, keys, and schema discipline applied directly in projects like Campus Nexus.',
      focus: ['ER Modeling', 'Normalization', 'Schema Design', 'Transactions'],
      links: ['sql', 'ds']
    }
  ],

  /* Projects showcase */
  projects: [
    {
      id: 'campus-nexus',
      number: '01',
      category: 'DATABASE SYSTEM · FEATURED',
      title: 'Campus Nexus',
      subtitle: 'Campus Event, Venue & Resource Treasury Database System',
      description:
        'A structured relational database system envisioned to unify how colleges coordinate events, reserve venues, and track shared resources without scheduling conflicts or fragmented spreadsheets.',
      tags: ['SQL', 'DBMS', 'ER Modeling', 'Normalization', 'Schema Design'],
      previewType: 'image',
      image: 'assets/campus-nexus.jpg',
      imageAlt: 'Artistic holographic visualization of the Campus Nexus celestial database vault',
      telemetry: [
        { label: 'VENUES', state: 'Indexed' },
        { label: 'EVENTS', state: 'Scheduled' },
        { label: 'TREASURY', state: 'Balanced' }
      ],
      githubUrl: null,
      demoUrl: null,
      statusNote: 'Architecture & database system spotlight · Repository link placeholder ready for update.',
      highlights: [
        'Relational schema mapping Events, Venues, Clubs, Bookings, and Shared Equipment Inventory.',
        'Designed to prevent double-booking conflicts through structured constraints and booking states.',
        'Normalized tables separating resource treasury records from transient event schedules for cleaner auditing.',
        'Query patterns tailored for organizers checking venue availability, budgets, and historical event reports.'
      ],
      architecture: [
        { layer: 'Core Entities', detail: 'Students, Clubs, Events, Venues, Resources, Treasury Ledger' },
        { layer: 'Integrity Rules', detail: 'Primary/foreign keys, temporal slot checks, allocation tracking' },
        { layer: 'Data Insights', detail: 'Utilization summaries, upcoming calendars, resource return audits' }
      ]
    },
    {
      id: 'celestial-portfolio',
      number: '02',
      category: 'INTERACTIVE EXPERIENCE',
      title: 'Celestial Universe Portfolio',
      subtitle: 'Personal Digital Space Built in Pure Web Fundamentals',
      description:
        'This very website—handcrafted without frameworks or CSS libraries to prove how far HTML5, CSS3, and Vanilla JavaScript can go in creating an atmospheric, responsive, story-driven universe.',
      tags: ['HTML5', 'CSS3', 'Vanilla JS', 'Canvas API', 'Motion Design'],
      previewType: 'live-cosmos',
      githubUrl: null,
      demoUrl: null,
      statusNote: 'Live right here · Ready to deploy seamlessly via GitHub Pages or Netlify.',
      highlights: [
        'Multi-depth HTML5 Canvas starfield with twinkling stars, shooting meteors, and mouse-reactive particles.',
        'Interactive solar-system skill map featuring dynamically drawn constellation lines and zero fake percentages.',
        'Scroll-linked SVG constellation timeline, magnetic buttons, subtle 3D tilt, and custom trailing cursor.',
        'Full reduced-motion accessibility support, keyboard navigation, and zero external framework bloat.'
      ],
      architecture: [
        { layer: 'Structure', detail: 'Semantic HTML5 sections with accessible ARIA labels and modals' },
        { layer: 'Visual Layer', detail: 'Modular CSS custom properties, glassmorphism, fluid typography' },
        { layer: 'Interactivity', detail: 'Four clean Vanilla JS modules: data, universe, interactions, sections' }
      ]
    }
  ],

  futureProjects: [
    {
      id: 'algo-observatory',
      index: '03',
      title: 'Algorithm Observatory',
      kind: 'Visual Concept',
      summary:
        'An interactive playground to visualize sorting, graph traversal, and core Data Structures with serene cosmic motion.',
      tags: ['Vanilla JS', 'Data Structures', 'Canvas']
    },
    {
      id: 'mentor-constellation',
      index: '04',
      title: 'Peer Study Constellation',
      kind: 'Community Idea',
      summary:
        'A calm collaborative study guide hub reflecting my passion for teaching, mentoring, and simplifying tough IT concepts.',
      tags: ['HTML/CSS', 'Education', 'UI Craft']
    },
    {
      id: 'creative-sketches',
      index: '05',
      title: 'Midnight Creative Lab',
      kind: 'Art & Code',
      summary:
        'A growing sketchbook of generative starfields, typography poems, and experimental CSS micro-interactions.',
      tags: ['Creative Coding', 'Art', 'Motion']
    }
  ],

  /* Education animated timeline */
  timeline: [
    {
      phase: 'FLAGSHIP MILESTONE',
      title: 'B.Tech in Information Technology',
      institution: 'Vishwajyothi College of Engineering and Technology',
      description:
        'Embarking on an engineering journey blending software fundamentals, structured problem-solving, systems design, and collaborative campus life.',
      tags: ['Information Technology', 'B.Tech', 'VJCET'],
      featured: true
    },
    {
      phase: 'FOUNDATIONAL ORBIT',
      title: 'Programming & Algorithmic Thinking',
      institution: 'C · Python · Data Structures',
      description:
        'Cultivating precision and clarity—learning how data moves through memory, how clean abstractions emerge, and how to decompose complex puzzles calmly.',
      tags: ['C', 'Python', 'Data Structures'],
      featured: false
    },
    {
      phase: 'SYSTEMS & CRAFT',
      title: 'Web Fundamentals & Database Systems',
      institution: 'HTML · CSS · JavaScript · SQL · DBMS',
      description:
        'Connecting human-centered interfaces with dependable data foundations through projects like Campus Nexus and expressive front-end explorations.',
      tags: ['SQL', 'DBMS', 'Campus Nexus', 'Web Dev'],
      featured: false
    },
    {
      phase: 'HUMAN CONSTELLATION',
      title: 'Teaching, Mentoring & Leadership',
      institution: 'Presentations · English · Peer Guidance',
      description:
        'Growing beyond technical coursework by guiding fellow learners, leading group initiatives, sharpening stage communication, and championing creative clarity.',
      tags: ['Mentoring', 'Leadership', 'Communication'],
      featured: false
    },
    {
      phase: 'NEXT HORIZON',
      title: 'Continuing the Journey',
      institution: 'Aspiring Software Developer',
      description:
        'Eager to turn curiosity into impactful software, deepen full-stack engineering foundations, collaborate on meaningful teams, and never stop learning.',
      tags: ['Growth', 'Software Craft', 'Lifelong Learning'],
      featured: false
    }
  ],

  /* Beyond Technology interactive digital moodboard */
  moodboard: [
    {
      id: 'mb-art',
      category: 'art',
      categoryLabel: 'Art',
      title: 'Moonlit Sketchbooks & Visual Harmony',
      coord: '01 · VISUAL',
      layout: 'tall',
      type: 'image',
      image: 'assets/mood-art.jpg',
      imageAlt: 'Open sketchbook glowing with silver-lavender paint drifting into stardust',
      caption: 'Drawing teaches me to pause, observe light, and balance empty space.',
      reflection:
        'Before ideas become interfaces or systems, I see them in shapes, contrast, and atmosphere. Art trains my eye for subtle detail—the spacing around a heading, the curve of a transition, the emotional tone of color—turning functional technology into something people genuinely remember.',
      quote: '“Every crisp layout begins with an artist’s patience.”'
    },
    {
      id: 'mb-creativity',
      category: 'creativity',
      categoryLabel: 'Creativity',
      title: 'Curiosity as a Compass',
      coord: '02 · MINDSET',
      layout: 'manifesto',
      type: 'editorial',
      caption: 'Connecting unexpected dots between poetry, design, and engineering.',
      reflection:
        'Creativity isn’t reserved for canvases—it lives in how we reframe stubborn bugs, name variables clearly, structure presentations, and imagine kinder digital experiences. I love asking “what if this felt wondrous instead of ordinary?”',
      quote: '“Logic builds the bridge; imagination decides where it leads.”'
    },
    {
      id: 'mb-english',
      category: 'english',
      categoryLabel: 'English',
      title: 'Words, Rhythm & Clarity',
      coord: '03 · LANGUAGE',
      layout: 'wide',
      type: 'image',
      image: 'assets/mood-english.jpg',
      imageAlt: 'Open antique book suspended in starry midnight mist with luminous pages',
      caption: 'Strong communication turns intricate technical concepts into resonant stories.',
      reflection:
        'A love for English shapes everything I write—documentation, essays, UI microcopy, and spoken explanations. Choosing the right word is remarkably similar to choosing the right data structure: simplicity and resonance make everything lighter.',
      quote: '“Clarity is the quietest form of elegance.”'
    },
    {
      id: 'mb-teaching',
      category: 'teaching',
      categoryLabel: 'Teaching',
      title: 'The Joy of the “Aha!” Moment',
      coord: '04 · MENTORING',
      layout: 'tall-right',
      type: 'image',
      image: 'assets/mood-teaching.jpg',
      imageAlt: 'Futuristic moonlit amphitheater with luminous floating constellation arcs',
      caption: 'Helping someone grasp a tough concept deepens my own understanding tenfold.',
      reflection:
        'Teaching and mentoring remind me why technology matters: people. Breaking a difficult idea into approachable analogies, listening patiently, and celebrating another learner’s breakthrough is one of the most fulfilling feelings I know.',
      quote: '“To teach softly is to leave a lantern for the next traveler.”'
    },
    {
      id: 'mb-presentations',
      category: 'presentations',
      categoryLabel: 'Presentations',
      title: 'Storytelling on Stage',
      coord: '05 · PRESENCE',
      layout: 'spotlight',
      type: 'spotlight',
      caption: 'Blending visual pacing, calm voice, and structured narrative under the spotlight.',
      reflection:
        'Presenting is where art, English, and engineering perform together. I enjoy crafting clean visual slides, pacing arguments like stories, holding a room with composure, and inviting genuine curiosity during discussions.',
      quote: '“A memorable presentation feels less like a lecture and more like a shared discovery.”'
    },
    {
      id: 'mb-leadership',
      category: 'leadership',
      categoryLabel: 'Leadership',
      title: 'Steady Direction in Motion',
      coord: '06 · VISION',
      layout: 'wide-bottom',
      type: 'image',
      image: 'assets/mood-leadership.jpg',
      imageAlt: 'Silver celestial armillary sphere hovering above mirror-like midnight water and aurora',
      caption: 'Leading through empathy, steady focus, and uplifting every voice in the team.',
      reflection:
        'To me, leadership is never about speaking the loudest. It is about creating calm clarity when timelines tighten, organizing strengths thoughtfully, and making sure everyone feels valued enough to contribute their best work.',
      quote: '“True guidance illuminates the horizon without overshadowing the stars.”'
    }
  ]
};
