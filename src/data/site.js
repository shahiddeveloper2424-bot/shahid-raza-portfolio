/**
 * SITE CONFIG — single source of truth for personal / contact details.
 *
 * HONESTY RULE: only verified details belong here.
 * Anything still set to `null` renders as a clearly labelled placeholder
 * in the UI. Do NOT invent an email, phone number, location or social
 * profile — add it here only when the owner has supplied and verified it.
 */
export const site = {
  name: 'Shahid Raza',
  firstName: 'Shahid',
  role: 'Full-Stack Developer',
  positioning: 'Full-Stack Developer · React & MERN · Android (Java) · Urdu-first products',
  // PORTRAIT PHOTO — the owner's real photo belongs at this exact path:
  //   public/images/profilephoto.jpeg
  // The file does NOT exist yet. Until the owner adds it, the Portrait
  // component renders a clearly labelled designed placeholder instead.
  // Never substitute a stock photo or a fabricated face.
  photo: '/images/profilephoto.jpeg',
  tagline: 'I build complete software products — web systems, e-commerce and Urdu-first Android apps — and ship them live.',
  // One honest sentence, taken from the owner's own project description.
  intro:
    'Full-stack developer building complete products end to end: a live school management system, an all-Urdu Android app for tailors, inventory and khata systems for real shops, e-commerce stores and browser tools — with React, JavaScript, Node.js, MongoDB and Java for Android.',
  location: null, // PLACEHOLDER — owner to supply (e.g. "Pakistan")
  availability: null, // PLACEHOLDER — owner to supply (e.g. "Available for new projects")

  contact: {
    // Verified — supplied by the owner 2026-10-22.
    email: 'shahiddeveloper2424@gmail.com',
    // Verified — supplied by the owner 2026-10-22 (international format, digits only for wa.me).
    whatsapp: '923288985191',
    whatsappDisplay: '+92 328 8985191',
  },

  socials: {
    // Verified: this is the GitHub account that owns this repository.
    github: 'https://github.com/shahiddeveloper2424-bot',
    githubHandle: 'shahiddeveloper2424-bot',
    linkedin: null, // PLACEHOLDER — owner to supply verified profile URL
  },

  // Verified — supplied by the owner 2026-10-22. No CGPA, awards or
  // certifications are claimed: none were provided or verified.
  education: [
    {
      degree: 'Bachelor of Science in Computer Science (BSCS)',
      institution: 'Government College University Faisalabad (GCUF)',
      session: '2023–2027',
      semester: '7th Semester',
      status: 'Currently enrolled',
    },
  ],
  // Practical experience = independent project work (no formal employment
  // is claimed). Focus lines are verified against each project's case study.
  experienceIntro:
    'I build web applications and software projects to develop practical skills in frontend and backend development, database integration, authentication, responsive interfaces, and application problem-solving. I focus on turning ideas into usable software while continuously improving functionality, code quality, and user experience.',
  // AI-assisted development — verified against the owner's actual workflow:
  // this portfolio, EduCore testing and PRINTORA work were built with the
  // Muse AI agent platform. Ollama has NOT been used — it stays 'Planned'
  // in the AI Personal Agent case study and is not listed as a skill here.
  aiAssisted: {
    summary:
      'I use AI tools as a development assistant — to help write and improve code, troubleshoot bugs and explore solutions faster, and keep larger projects moving when deadlines are tight. I treat AI as support, not as a substitute for my own judgment: every piece of AI-assisted code is reviewed, adjusted and tested before I consider it done.',
    text:
      'I use AI tools as a practical development assistant to write and improve code, troubleshoot technical issues, explore solutions, and accelerate software development. When project requirements are complex or deadlines are tight, I use AI assistance to work more efficiently, reduce repetitive tasks, and make progress on larger projects without compromising code quality.',
    technologies:
      'JavaScript, React, Vite, Tailwind CSS, Node.js, Express.js, MongoDB, REST APIs, Java for Android, HTML, and CSS. I also have basic Python knowledge.',
    uses: [
      { label: 'Code Development', text: 'Assist with writing React components, JavaScript functionality, API endpoints, and database operations.' },
      { label: 'Debugging & Problem-Solving', text: 'Investigate errors, understand root causes, explore fixes, and test solutions.' },
      { label: 'Full-Stack Development', text: 'Accelerate frontend and backend implementation, API integration, authentication workflows, and database connectivity.' },
      { label: 'UI/UX Improvement', text: 'Refine responsive layouts, component styling, navigation, and user experience.' },
      { label: 'Large Projects & Tight Deadlines', text: 'Break complex requirements into manageable tasks, speed up implementation, and make development more efficient.' },
      { label: 'Testing & Code Quality', text: 'Help identify edge cases, improve code organization, and develop tests to verify functionality.' },
    ],
    examples: [
      { name: 'EduCore — School Management System', text: 'AI-assisted implementation and debugging across React interfaces, backend APIs, database workflows, and school-management features.' },
      { name: 'Shahid Fashion Store', text: 'Assistance with e-commerce interfaces, product-management workflows, backend functionality, and image integration where implemented.' },
      { name: 'PDF Toolkit Pro', text: 'Assistance with implementing and troubleshooting browser-based PDF utilities.' },
      { name: 'AI Personal Agent', text: 'A working project in development focused on exploring personal AI assistance and software-development workflows. Only verified, implemented capabilities are presented as working features.' },
    ],
    tools: 'Muse (Meta AI agent platform) — used daily for coding assistance, debugging, project planning, UI improvement and deployments',
    closing:
      'I use AI as a productivity tool, not as a replacement for my own learning, reasoning, or technical judgment. I review generated code, make necessary adjustments, and test implementations before considering them complete. My goal is to solve problems faster, reduce development time, and build functional, maintainable software while remaining responsible for the final results.',
    note:
      'A distinction I keep clear: AI tools helped me build these projects — that does not make the projects themselves AI-powered. The exceptions are LearnFlow AI and the AI Personal Agent, where AI is part of the product itself.',
  },
  experienceProjects: [
    { slug: 'educore', focus: 'Flagship — live school management system: five role panels, notice-board login, dashboard with fee/attendance graphs, full Urdu RTL, slow-internet progressive loading' },
    { slug: 'darzi-pro', focus: 'All-Urdu Android tailor app (Java) — naap, bookings, WhatsApp parchis, hisaab, Drive backup, white-label shop builds, live web demo' },
    { slug: 'bizflow', focus: 'Live shopping-bag inventory, POS billing and khata SaaS — catalogue, stock, udhaar ledger, cash closing' },
    { slug: 'shahid-fashion-store', focus: 'Full-stack fashion e-commerce — storefront, customer accounts, a 14-section admin panel, a server-side orders engine and Cloudinary product imagery' },
    { slug: 'bag-khata', focus: 'Urdu khata Android app for a bag shop — party ledgers, multi-item sales, WhatsApp parchi' },
    { slug: 'pdf-toolkit-pro', focus: 'Browser-based PDF tools — eight utilities that process files entirely on the user’s device' },
    { slug: 'printora', focus: 'Print-on-demand e-commerce (paused) — storefront, product customisation studio and a full admin panel; demo data labelled' },
    { slug: 'ai-personal-agent', focus: 'A personal AI agent for development work — coding help, debugging, research and scheduled tasks; actively developed and tested' },
  ],
}

export const navLinks = [
  { label: 'Projects', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Services', href: '/#services' },
  { label: 'Process', href: '/#process' },
  { label: 'Contact', href: '/#contact' },
]
