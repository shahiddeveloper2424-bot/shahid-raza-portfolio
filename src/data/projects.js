/**
 * PROJECTS — honest presentations only, ordered by importance:
 * EduCore (flagship, live) → Darzi Pro → BizFlow → Fashion Store →
 * PDF Toolkit Pro → Bag Khata → PRINTORA (paused, demo labelled) →
 * AI Personal Agent → LearnFlow AI → Auth case study → TaskFlow.
 * - tier: 'flagship' (large panel) | 'major' (card) | 'more' (compact row)
 * - Screenshots are real captures; demo/sample data inside them is
 *   labelled in the caption and, where the app does it, in the app itself.
 * - No sales, customers or employment are claimed anywhere in this file.
 */
export const projects = [
{
    slug: 'educore',
    tier: 'flagship',
    category: 'School Management Software',
    index: '01',
    title: 'EduCore',
    subtitle: 'Live School Management System',
    status: 'Live',
    statusNote:
      'EduCore is live on Vercel and in active development. The screenshots on this page are real captures of the current system (December 2026) running with a demo school dataset — the figures inside them are demonstration data, not a real school’s records. A public demo login is available on request.',
    year: '2026',
    role: 'Design & full-stack development',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Cloudinary', 'Playwright'],
    summary:
      'My flagship product: a complete school management system for small private schools — five role panels (Admin, Teacher, Accountant, Parent, Student), students, fees, attendance, timetable, exams and notices in one web application, with a full Urdu right-to-left mirror of the entire interface.',
    challenge:
      'Small schools run on paper registers and spreadsheets: fee status is hard to track, attendance takes hours to compile, parents have no window into their child’s progress — and the internet connection is often slow, so heavy software that blanks out on a weak connection simply gets abandoned for the register.',
    approach:
      'EduCore is built around how a school actually runs. The timetable is the single source of truth for who teaches what; enrollment is authoritative for class placement across academic years; and every panel is role-scoped so each person sees only their own work. The interface was redesigned piece by piece in December 2026 — a “School Notice Board” login, a balanced dashboard with six daily actions, grouped sidebar, live-preview settings and whole-panel themes — and engineered for slow connections with progressive loading, cached data shown first, skeletons and retry instead of blank screens.',
    features: [
      'Five role panels — Admin, Teacher, Accountant, Parent and Student — each scoped to its own data and permissions',
      '“School Notice Board” login: the school’s own notices, crest and branding on the sign-in page, editable from Settings with a live preview',
      'Balanced admin dashboard: greeting header with the current period, four key numbers, six daily quick actions, fee-collection and attendance graphs, the current-period timetable board, Needs Attention, class overview and recent admissions',
      'Students module rebuilt end to end: register list with search and filters, a 5-step Add Student wizard, profile with history, guardians and documents',
      'Complete fee management — per-class structures, invoices, collections, receipts, outstanding/overdue position and defaulter reports',
      'Attendance for students and staff with daily registers, summaries, CSV export and printable registers',
      'Timetable as the single source of truth for subject-teacher responsibility, with conflict detection and a per-teacher timetable view',
      'Examinations, marks entry and printable result cards; homework, notices, certificates and student ID cards',
      'Full Urdu RTL mirror of the whole interface — every screen, including settings — plus light/dark modes and switchable colour themes',
      'Built for slow internet: progressive loading, cached data first, skeleton screens and retry states instead of blank pages or forced sign-outs',
      'Academic-year lifecycle with promotion (pass rules, repeat and graduation flows) — the admin confirms every run, nothing auto-promotes',
      'Private document storage: uploads verified by content and served only through role-authorized access; teachers never see medical notes or identity numbers',
    ],
    users:
      'School administrators who need one current view of the whole school, teachers marking attendance and entering marks for their own classes, accountants collecting fees, and parents and students following attendance, fees and results from their own panels.',
    challenges: [
      {
        title: 'Slow internet vs the paper register',
        text: 'If loading takes too long, a school goes back to paper. EduCore shows cached data first, streams the rest in progressively with skeletons, retries instead of blanking, and reconnects to the database server-side so a weak connection no longer errors the login or signs people out instantly.',
      },
      {
        title: 'One source of truth for teaching responsibility',
        text: 'Marks, attendance and class views used to disagree about who teaches a subject. The settled architecture makes the timetable the only source for subject-teacher responsibility, with class-incharge rights layered on top — no duplicate assignment screens to drift apart.',
      },
      {
        title: 'Urdu that reads properly, not mirrored English',
        text: 'The full interface mirrors right-to-left in Urdu with Nastaliq typography, bidi-safe mixed strings (names, phone numbers, dates stay in the right order), and single-language role names — designed and checked screen by screen, in light and dark modes.',
      },
    ],
    outcomes: [
      'Live in production on Vercel — frontend and API deployed separately against a managed MongoDB database, with authenticated document delivery',
      'December 2026 redesign shipped piece by piece and verified live after every push: notice-board login, dashboard, sidebar, settings, themes, students module, dark mode and Urdu RTL polish',
      'Also my Final Year Project at GCUF: the FYP scope adds three new modules on top of this base — student at-risk prediction, an automated timetable generator and an Urdu parent assistant (in planning with my supervisor, not yet built)',
      'Stated honestly: EduCore is a working, live system still being refined with real feedback — it is presented here as exactly that, not as a finished enterprise product',
    ],
    links: {
      live: 'https://school-management-system-frontend-nu.vercel.app',
      liveLabel: 'View live system',
      github: null,
      githubNote: 'Source code is kept in a private repository — a demo login and code walkthrough are available on request.',
    },
    screenshot: '/images/projects/educore-dashboard-2026.svg',
    screenshotNote: 'Real screenshot — the current EduCore admin dashboard (December 2026), demo school dataset',
    screenshotSize: [1024, 1160],
    edition: 'FLAGSHIP · LIVE',
    gallery: [
      {
        src: '/images/projects/educore-login-2026.svg',
        alt: 'EduCore School Notice Board login — real screenshot',
        caption: 'The “School Notice Board” login — a real screenshot: the school’s own notices pinned beside five role cards (Admin, Teacher, Accountant, Parent, Student). Branding is editable in Settings with a live preview of this exact page.',
        size: [1280, 800],
      },
      {
        src: '/images/projects/educore-students-2026.svg',
        alt: 'EduCore students module — real screenshot',
        caption: 'Students, rebuilt — a real screenshot: register list with search, class/status filters and bordered actions, feeding a 5-step Add Student wizard. Demo dataset shown.',
        size: [1280, 889],
      },
      {
        src: '/images/projects/educore-urdu-2026.svg',
        alt: 'EduCore dashboard in Urdu RTL on mobile — real screenshot',
        caption: 'Full Urdu RTL — a real mobile screenshot: the whole dashboard mirrors right-to-left in Urdu, with the same graphs, timetable board and notices.',
        size: [390, 900],
      },
      {
        src: '/images/projects/educore-fees-real.webp',
        alt: 'EduCore fee dashboard — real screenshot',
        caption: 'Fee dashboard — a real screenshot: the current billing period’s invoiced, collected, outstanding and overdue position, with paid / unpaid / overdue invoice counts.',
        size: [1440, 900],
      },
      {
        src: '/images/projects/educore-attendance-real.webp',
        alt: 'EduCore attendance register — real screenshot',
        caption: 'Attendance register — a real screenshot: a class register loaded by date, class and section, with the day’s present / absent / late / leave totals and print / CSV options.',
        size: [1440, 900],
      },
    ],
    detailsPending: false,
  },
{
    slug: 'darzi-pro',
    tier: 'major',
    category: 'Android · Urdu-first Apps',
    index: '02',
    title: 'Darzi Pro',
    subtitle: 'All-Urdu Android App for Tailors',
    status: 'Android App · Web Demo Live',
    statusNote:
      'A complete, working Android app with a live web demo you can open below. It is built to be sold shop by shop as white-label builds; no sales figures are claimed here — the app, its demo and its feature set are the evidence.',
    year: '2026',
    role: 'Design & Android development',
    stack: ['Java (Android)', 'SQLite', 'Google Drive Backup', 'WhatsApp Integration', 'Offline Activation (ECDSA)', 'Urdu RTL UI'],
    summary:
      'An all-Urdu Android app that replaces the tailor’s paper register: customers, measurements (naap), bookings, printed and WhatsApp parchis, and full hisaab — designed for low-literacy tailors who read Urdu, not English.',
    challenge:
      'A tailor’s whole business lives in a paper register: measurements in a notebook, bookings in memory, balances worked out by hand. English software does not work for this user — every screen, button and receipt has to speak Urdu, work offline in the shop, and never lose a customer’s naap or a rupee of baqaya.',
    approach:
      'Darzi Pro is Urdu-first in every detail: big full-word buttons that never truncate, selection shown inside the card, search in every picker, and amounts written as Urdu words. The master app stays “Darzi Pro”, and each buying shop gets its own white-label build with that shop’s name and icon — while the package, signing key, backup format and activation stay identical, so data and updates never break between brands.',
    features: [
      'Complete booking flow: customer, suits with per-person measurements (naap) for qameez, shalwar, kurta, shirt, pant and waistcoat, rates, advance and delivery date',
      'Three parchis per booking — customer, shop and karigar (worker) copies — printed, downloaded, or sent to the customer’s own WhatsApp as a designed image with payment QR',
      'Ready-suit and baqaya-reminder messages in exact Urdu wording, sent by WhatsApp or SMS',
      'Full hisaab: collections, dues (baqaya) with ageing, filters by day/week/month/year, and every list opening its complete detail',
      'Repair bookings as a first-class flow — item, work items, rate and delivery in about a minute, no naap needed',
      'Google sign-in with Drive backup and restore; the app works fully offline in the shop and only goes online for backup and WhatsApp',
      'Offline owner-code activation bound to the shop’s email — no server or hosting cost, one email one account',
      'White-label builds: each shop’s own launcher name and icon, identical data and backup format across brands',
      'Parchi numbers permanently unique and forward-only — never reused after deletion, preserved across backup and restore',
      'Payment options per shop: Raast dynamic QR with the exact baqaya amount, static QR image, or number printed on the parchi',
    ],
    users:
      'Tailor shop owners and masters in Pakistan who run their shop from a paper register today — including low-literacy users who need every word in Urdu and every action one tap from where the thing is shown.',
    challenges: [
      {
        title: 'Urdu text that never breaks',
        text: 'Mixed Urdu, Latin names, phone numbers and amounts scramble easily in RTL layouts. The app uses bidi-safe ordering everywhere — addresses, dates and numbers always read in the right order on screen, on the parchi and in messages.',
      },
      {
        title: 'Numbers a shop can trust',
        text: 'Customer numbers and parchi numbers are forward-only and never reused, balances are computed from the record — never typed totals — and a deleted demo or restored backup can never resurrect or renumber real data.',
      },
      {
        title: 'One app, many shops',
        text: 'White-label builds change only the shop’s name, icon and chosen features. The database, backup format and activation are identical across brands, so a shop’s data survives updates and brand changes intact.',
      },
    ],
    outcomes: [
      'A complete Android product, iterated through 140+ versions against real shop feedback — every correction applied in the app itself and verified before delivery',
      'Live web demo (below) mirrors the Android app as the sales demo, including the WhatsApp parchi flow',
      'White-label builds prepared for individual shops, each with its own name and icon on the same trusted core',
      'Stated honestly: this is a product built for sale, presented without invented sales or customer claims',
    ],
    links: {
      live: 'https://tailor-management-system-wx9g.vercel.app',
      liveLabel: 'Open live web demo',
      github: null,
      githubNote: 'Android source is private; the live web demo above shows the working product.',
    },
    screenshot: '/images/projects/darzi-pro-home.svg',
    screenshotNote: 'App screen — Darzi Pro home in Urdu: today’s bookings, collections and total baqaya (sample data)',
    screenshotSize: [540, 960],
    gallery: [
      {
        src: '/images/projects/darzi-pro-booking.svg',
        alt: 'Darzi Pro booking form in Urdu — app screen',
        caption: 'Booking form — step-wise in Urdu with suit cards and a running total, designed so a tailor completes it without reading English.',
        size: [540, 960],
      },
      {
        src: '/images/projects/darzi-pro-customer.svg',
        alt: 'Darzi Pro customer detail in Urdu — app screen',
        caption: 'Customer detail — total suits, family measurements and booking history for one customer, with one-tap call and WhatsApp.',
        size: [540, 960],
      },
    ],
    detailsPending: false,
  },
{
    slug: 'bizflow',
    tier: 'major',
    category: 'Business Software',
    index: '03',
    title: 'BizFlow',
    subtitle: 'Shopping-Bag Inventory, POS & Khata — Live SaaS',
    status: 'Live',
    statusNote:
      'Live on Vercel — frontend and API as separate deployments. Screenshots show the built-in demo store, labelled as demo inside the app itself; no customer or sales figures are claimed.',
    year: '2026',
    role: 'Design & full-stack development',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB Atlas', 'JWT'],
    summary:
      'A live inventory, billing and khata system built for a shopping-bag store: bag catalogue by material, size and micron, POS billing, stock, purchases, customer udhaar ledger, expenses and daily cash closing.',
    challenge:
      'A bag shop sells by piece, pack and bundle, at retail and wholesale rates, to walk-in customers and khata accounts — while stock, supplier balances and the day’s cash all have to agree at closing time. Generic POS software does not model any of that.',
    approach:
      'BizFlow models the trade directly: bag products carry material, size, microns and retail/wholesale prices; the POS register bills in the right unit and rate; every sale can land on a customer’s khata; and the dashboard closes the day with sales, estimated profit, udhaar and supplier payables in one view.',
    features: [
      'Bag catalogue built for the trade — plastic, kraft and non-woven bags by size, microns, retail and wholesale prices, with CSV import/export and label printing',
      'POS billing register with unit-aware quantities (piece / pack / bundle) and retail–wholesale price modes',
      'Khata (udhaar) customer ledger — balances, payments and statements per customer',
      'Stock & inventory with low-stock alerts, purchases and supplier payables',
      'Sales & invoices, expenses, reports and a daily cash-closing flow',
      'Dashboard with today / 7-day / month views: total sales, estimated net profit, customer udhaar and supplier balances',
      'Owner account with JWT authentication; demo store data clearly labelled inside the app',
    ],
    users:
      'Shopping-bag and packaging store owners who bill at a counter, sell on khata, and need stock, udhaar and daily cash to agree without a paper ledger.',
    challenges: [
      {
        title: 'Units and rates that match the counter',
        text: 'The same bag sells per piece to one customer and per bundle at wholesale to another. Pricing and stock are unit-aware end to end, so a bundle sale decrements the right stock at the right rate.',
      },
      {
        title: 'Cash closing that actually closes',
        text: 'Sales, khata payments, purchases and expenses all feed one daily closing figure, so the owner can see whether the drawer and the system agree before locking up.',
      },
    ],
    outcomes: [
      'Live in production on Vercel — storefront app and API deployed separately against MongoDB Atlas, health-checked',
      'Complete trade workflow in one system: catalogue, POS, khata, stock, purchases, expenses, closing and reports',
      'Presented honestly with its labelled demo store — no invented customers or revenue',
    ],
    links: {
      live: 'https://shopping-bag-store-management-9g1d.vercel.app',
      liveLabel: 'View live system',
      github: null,
      githubNote: 'Source code is kept in a private repository.',
    },
    screenshot: '/images/projects/bizflow-dashboard.svg',
    screenshotNote: 'Real screenshot — BizFlow dashboard with its labelled demo store',
    screenshotSize: [1280, 720],
    gallery: [
      {
        src: '/images/projects/bizflow-pos.svg',
        alt: 'BizFlow POS billing register — real screenshot',
        caption: 'POS billing — a real screenshot: the register with the current sale bill, khata customer and payment methods, in the labelled demo store.',
        size: [1280, 720],
      },
    ],
    detailsPending: false,
  },
  {
    slug: 'shahid-fashion-store',
    tier: 'major',
    category: 'E-commerce',
    index: '04',
    title: 'Shahid Fashion Store',
    subtitle: 'Full-Stack Fashion E-Commerce Platform',
    status: 'Live',
    statusNote:
      "Live in production on Vercel — the storefront and its API run as two separate deployments backed by a managed MongoDB database, and the store serves real catalogue data with working customer accounts and Cash on Delivery checkout. The source code lives in a private GitHub repository; the screenshots on this page are from the real application running in live-API mode with the same seeded catalogue.",
    year: '2026',
    role: 'Design & full-stack development',
    stack: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Cloudinary'],
    summary:
      "A premium Pakistani fashion e-commerce platform — embroidered lawns, kurtas and festive collections — built as a monorepo: a React storefront with customer accounts and a full admin panel, an Express + MongoDB API with a server-side orders engine, and one canonical catalogue shared by both. It runs in two modes from the same codebase: a self-contained demo mode and a live-API mode.",
    challenge:
      "A real store cannot trust the browser: prices, discounts, stock and order totals must be recomputed on the server, sessions must survive refresh without becoming stealable, and checkout must never double-charge or oversell. At the same time the project had to stay easy to run and evaluate — a full store that only works on one machine, with one database, is hard for anyone to verify.",
    approach:
      "The monorepo keeps one source of truth: shared/ holds the canonical catalogue (24 products with PKR prices, variants and SEO data) consumed by the seed scripts, the demo adapter and the API alike. The storefront talks to services that switch between a local demo-data adapter and the live API, so demo mode and real mode exercise the same UI. On the server, pricing is always recomputed, orders are idempotent, inventory adjustments are oversell-safe, and sessions use httpOnly cookies with refresh rotation, double-submit CSRF and per-request role re-checks (documented in the project's own docs/SECURITY.md).",
    features: [
      'Storefront catalogue: 24 products with size/colour variants, categories (Men, Women, Unstitched, Stitched), collections, search, filters and a sale section',
      'Server-side cart and wishlist tied to the customer session, with quantities, shipping thresholds and totals computed by the API',
      'Checkout and orders engine: server-recomputed pricing, idempotent order placement, oversell-safe inventory, Cash on Delivery',
      'Customer accounts: registration, login, addresses, order history and account notifications',
      'Admin panel with 14 sections: dashboard analytics, orders, products, categories, collections, inventory, coupons, payments, banners, reviews, customers, reports and settings',
      'Product image management with Cloudinary uploads (Multer pipeline) on the backend',
      'Session security: httpOnly cookie auth with refresh rotation, double-submit CSRF, bcrypt password hashing, rate limiting and RBAC',
      'Two run modes from one codebase: demo mode with a local data adapter (no database needed) and live-API mode',
    ],
    users:
      'Online fashion shoppers in Pakistan buying stitched and unstitched clothing with Cash on Delivery — and the store administrator who runs the catalogue, orders, inventory and promotions from the admin panel.',
    challenges: [
      {
        title: 'One codebase, two modes',
        text: 'Demo mode and live-API mode had to behave identically in the UI while one runs entirely in the browser. A service layer over a demo-data adapter — with demo content clearly labelled and demo checkout storing orders only in the browser — keeps the modes from drifting apart.',
      },
      {
        title: 'Order integrity',
        text: 'Checkout recomputes every total on the server rather than trusting the client, order placement is idempotent so a double submit cannot create two orders, and inventory is adjusted in an oversell-safe way when orders are placed and cancelled.',
      },
      {
        title: 'Sessions that can be revoked',
        text: 'Access uses httpOnly cookies with refresh-token rotation and server-side sessions that can be revoked, CSRF is handled with a double-submit token, and admin routes re-check the role on every request instead of trusting the login once.',
      },
    ],
    outcomes: [
      'Live in production on Vercel — storefront and API deployed as separate projects against a managed MongoDB database, serving the seeded 24-product catalogue (PKR) with working accounts, cart and Cash on Delivery checkout',
      'Backend test suite passes 140/140 (node:test + Supertest against an in-memory MongoDB) and the frontend production build passes — both re-verified in October 2026',
      'Source code published to a private GitHub repository with a hardened .gitignore — only .env.example files, never real credentials',
      'Stated honestly in the project itself: Cash on Delivery only (no online payments yet), password-reset email returns 503 until SMTP is configured, and the product photography is AI-generated placeholder imagery, not studio photography',
    ],
    links: {
      live: 'https://shahid-fashion-store.vercel.app',
      liveLabel: 'Visit Live Store',
      github: null,
      githubNote: 'Source code is kept in a private repository.',
    },
    screenshot: '/images/projects/shahid-fashion-store-cover.webp',
    screenshotNote:
      'Real screenshot — the actual storefront home page running locally in live-API mode with its seeded catalogue. The product photography is AI-generated placeholder imagery, as the project itself documents.',
    screenshotSize: [1440, 900],
    gallery: [
      { src: '/images/projects/fashion-gallery-shop.webp', alt: 'Shahid Fashion Store shop page with the product grid', caption: 'Real screenshot — the shop grid with the seeded 24-product catalogue, prices in PKR.', size: [1440, 900] },
      { src: '/images/projects/fashion-gallery-product.webp', alt: 'Product detail page with variants and add to cart', caption: 'Real screenshot — a product page with variant selection and add to cart.', size: [1440, 900] },
      { src: '/images/projects/fashion-gallery-cart.webp', alt: 'Shopping cart with an added product and order summary', caption: 'Real screenshot — the cart after adding a product; subtotal, Rs 250 shipping and the free-shipping threshold are computed by the app.', size: [1440, 900] },
      { src: '/images/projects/fashion-gallery-admin.webp', alt: 'Admin dashboard of Shahid Fashion Store', caption: 'Real screenshot — the admin dashboard on the live API with a freshly seeded local database (no sales yet, so the figures are honestly zero).', size: [1440, 900] },
      { src: '/images/projects/fashion-gallery-mobile.webp', alt: 'Shahid Fashion Store home page on a mobile viewport', caption: 'Real screenshot — the storefront home page at a 390px mobile viewport.', size: [390, 844] },
    ],
    detailsPending: false,
  },
  {
    slug: 'pdf-toolkit-pro',
    tier: 'major',
    category: 'Web Applications',
    index: '05',
    title: 'PDF Toolkit Pro',
    subtitle: 'Browser-Based PDF Tools',
    status: 'Live Project',
    statusNote: 'Live and fully client-side. Stated limitations, from the project itself: files over ~50 MB trigger a warning and may be slow on low-RAM devices; password-protected PDFs must be unlocked first; .docx conversion is content-faithful, not pixel-faithful.',
    year: '2026',
    role: 'Design & development',
    stack: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'pdf-lib', 'PDF.js', 'JSZip', 'Mammoth'],
    summary:
      'Eight professional PDF tools that run entirely in the browser — with real visual page previews and no uploads. Files never leave the user’s device.',
    challenge:
      'Most PDF tools make you upload private documents to a stranger’s server. The goal was the opposite: full PDF power — merging, splitting, converting, watermarking — with zero uploads, plus honest behaviour for the formats a browser genuinely cannot handle.',
    approach:
      'Everything runs client-side: pdf-lib is the engine, PDF.js renders true page thumbnails so users select real pages visually instead of guessing page numbers, and heavy pieces (like the Word converter) lazy-load only when needed. Unsupported formats are refused with a named, honest error instead of a broken download.',
    users:
      'Students, office staff and freelancers who handle PDFs daily and want the job done privately — no accounts, no uploads, no waiting on a server.',
    features: [
      'Merge PDF & Images — combine PDFs and JPG/PNG/WebP images in one ordered queue, with page size, orientation and margin controls',
      'PDF Maker — build a PDF from images, with preview and reordering',
      'Convert to PDF — images, .txt, .html and .docx files converted in-browser',
      'Split — visually select pages into individual PDFs or one combined file (ZIP download)',
      'Extract — click pages in any order to build a new PDF from just those pages',
      'Rotate — rotate selected pages 90°/180°/270° with a live thumbnail preview',
      'Reorder — move pages as a block, with undo and reset-to-original',
      'Watermark — live-preview watermark with text, size, opacity, rotation, colour and position controls',
    ],
    challenges: [
      { title: 'Real page previews, not blind page numbers', text: 'Most tools make users type page ranges blind. PDF.js renders an actual thumbnail of every page, so splitting, rotating and reordering are visual and verifiable before anything is downloaded.' },
      { title: 'Honest format limits', text: 'A browser cannot convert everything. Unsupported files (.doc, .xlsx, .pptx) are refused with a named error, and .docx conversion is labelled content-faithful rather than pixel-faithful — in the UI as well as here.' },
      { title: 'Fast first load despite a heavy engine', text: 'Tool pages lazy-load, and the ~305 KB Word-conversion library loads only when a .docx file is actually converted — the landing page stays light.' },
    ],
    outcomes: [
      'Live on Vercel — the deployment was re-verified for this portfolio (October 2026)',
      '53/53 engine tests passing in the project repository, including byte-verified merge order and honest refusal of unsupported formats',
      'Browser end-to-end checks 20/20 in the project repository, including mobile layout with no horizontal overflow',
      'Zero uploads by design — all processing happens on the user’s own device',
    ],
    links: {
      live: 'https://pdf-toolkit-pro-shahiddeveloper2424-1108.vercel.app',
      liveLabel: 'View live project',
      github: 'https://github.com/shahiddeveloper2424-bot/pdf-toolkit-pro',
      githubNote: null,
    },
    screenshot: '/images/pdf-toolkit-pro-cover.jpg', // Owner-supplied promotional artwork (concept visual — NOT an app screenshot).
    screenshotNote: 'Promotional concept artwork — not an application screenshot',
    screenshotSize: [1400, 933],
    gallery: [
      {
        src: '/images/projects/pdf-gallery-tools.webp',
        alt: 'PDF Toolkit Pro tools home — representative artwork of the eight tools',
        caption: 'The tools home — representative artwork: all eight verified tools (Merge, PDF Maker, Convert, Split, Extract, Rotate, Reorder, Watermark) in one grid. Try the real thing from the live link above.',
        size: [1600, 1150],
      },
      {
        src: '/images/projects/pdf-gallery-merge.webp',
        alt: 'PDF Toolkit Pro merge workflow — representative artwork',
        caption: 'Merging — representative artwork of the workflow: add files, drag them into order, and the merged PDF is built locally with pdf-lib and downloaded — nothing is uploaded.',
        size: [1600, 1150],
      },
      {
        src: '/images/projects/pdf-gallery-pages.webp',
        alt: 'PDF Toolkit Pro page tools — representative artwork',
        caption: 'Page tools — representative artwork: pages rendered with PDF.js so you can see the real document while rotating or reordering it.',
        size: [1600, 1150],
      },
    ],
    detailsPending: false,
  },
{
    slug: 'bag-khata',
    tier: 'major',
    category: 'Android · Urdu-first Apps',
    index: '06',
    title: 'Bag Khata',
    subtitle: 'Urdu Khata App for a Bag Shop',
    status: 'Android App',
    statusNote:
      'A working Android app built for a bag shop, iterated against the owner’s phone feedback. Screens show sample data, labelled as such inside the design. Backup is the planned next phase — stated plainly, not implied.',
    year: '2026',
    role: 'Design & Android development',
    stack: ['Java (Android)', 'SQLite', 'Canvas-drawn Parchi', 'WhatsApp Integration', 'Urdu RTL UI'],
    summary:
      'An Urdu khata (ledger) app for a bag shop: separate ledgers for shops and customers, multi-item sales with a printed-style parchi sent straight to the buyer’s WhatsApp, and a running balance after every entry.',
    challenge:
      'The shop’s udhaar lived in a paper khata: who owes what, since when, and what was sold — all worked out by hand, with mistakes costing real money. The owner needed Darzi-Pro-grade clarity in Urdu, on his phone, without English anywhere.',
    approach:
      'Bag Khata keeps shops and customers in separate sections, each party with a plain-language balance sentence (“آپ نے ان سے Rs N لینے ہیں”), the age of the oldest unpaid amount, and a running balance after every entry. Sales take multiple bag types with their own quantity, unit and rate on one parchi, drawn on canvas and sent directly to the buyer’s own WhatsApp.',
    features: [
      'Separate دکانیں (shops) and گاہک (customers) ledgers with searchable party pickers and contacts import',
      'Per-party khata: balance sentence in plain Urdu, oldest-unpaid age, running balance after every entry',
      'Big 🔴 دیا / 🟢 ملا actions — gave and received — with payments capped at the actual baqaya so balances can never go wrong',
      'Multi-item sales: each bag type with its own quantity, unit and rate, sale discount, one parchi',
      'Canvas-drawn parchi sent directly to the buyer’s WhatsApp — no share picker, no extra steps',
      'Full-detail WhatsApp statement for any party',
      'Home with split totals and a 7-day sales chart; Hisaab with shop-vs-customer and per-bag-type breakdowns',
      'Editable payments, calendar date pickers, first-run shop setup and designed empty states',
    ],
    users:
      'A bag-shop owner who sells to shops and walk-in customers on udhaar and needs the khata to be exact, in Urdu, on the phone in his pocket.',
    challenges: [
      {
        title: 'Money that cannot be typed wrong',
        text: 'Wasooli is capped at the baqaya, sale payment at the net total and discount at the gross — the app refuses impossible amounts instead of recording them, so the ledger stays trustworthy.',
      },
      {
        title: 'Urdu layout discipline',
        text: 'Rebuilt to a professional standard after owner feedback: Urdu line-height and font padding, money that auto-shrinks instead of overlapping, bidi-safe ordering and dates present wherever they belong.',
      },
    ],
    outcomes: [
      'Working Android app (v3.1) with the complete khata workflow, same database across versions so shop data survives install-over updates',
      'Phase 1 is khata-only by design; backup and production hardening are the stated next phase',
      'Presented with labelled sample data — no invented shop figures',
    ],
    links: { live: null, liveLabel: null, github: null, githubNote: 'Android app delivered directly to the shop; no public demo link.' },
    screenshot: '/images/projects/bag-khata-home.svg',
    screenshotNote: 'App screen — Bag Khata home in Urdu with total baqaya split by shops and customers (sample data, labelled in-app)',
    screenshotSize: [520, 1080],
    gallery: [
      {
        src: '/images/projects/bag-khata-khata.svg',
        alt: 'Bag Khata party ledger in Urdu — app screen',
        caption: 'Party khata — balance sentence, running balance after every entry and دیا / ملا actions (sample data).',
        size: [520, 1080],
      },
      {
        src: '/images/projects/bag-khata-parchi.svg',
        alt: 'Bag Khata sale parchi — app screen',
        caption: 'The sale parchi — drawn by the app and sent directly to the buyer’s own WhatsApp (sample data).',
        size: [520, 1455],
      },
    ],
    detailsPending: false,
  },
  {
    slug: 'printora',
    tier: 'more',
    category: 'E-commerce',
    index: '07',
    title: 'PRINTORA',
    subtitle: 'Print-on-Demand E-Commerce Platform',
    status: 'Paused — Private Preview',
    statusNote: 'PRINTORA is currently paused by the owner while other products ship. The storefront is built and running as a private preview; its public link is intentionally not published yet. A live demo will be linked here as soon as the owner releases it. Payment-method work and final launch steps are intentionally deferred by the owner.',
    year: '2026',
    role: 'Design & full-stack development',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Mongoose'],
    summary:
      'A print-on-demand storefront where customers in Pakistan and worldwide can browse products, customise designs in an interactive studio, and order in PKR with multi-currency display.',
    challenge:
      'Print-on-demand needs more than a shop: customers design the product themselves, so the storefront, a real design studio, print-area validation and a full operations admin all have to work as one system — without weakening checkout, permissions or pricing rules.',
    approach:
      'Built phase by phase on a MERN stack, with a strict rule carried through the whole project: targeted, verified changes only. Server stays authoritative for totals, discounts, shipping and currency conversion; orders store the PKR amount together with the FX snapshot used at purchase time.',
    features: [
      'Storefront with dynamic homepage — collections, banners and best sellers ranked from real order data',
      'Design Studio: text & image layers, front/back views, transforms, undo/redo and saved designs',
      'Genuine print validation — printable bounds and DPI checks in the studio and admin print-area editor',
      'Multi-currency display (PKR base) with country detection and a manual override that is never silently reset',
      'Full admin: products, orders, fulfillment, inventory, customers, reviews, discounts, content, finance, reports, staff & permissions, audit log',
      'Honest payments: Cash on Delivery live; card payments shown as unavailable until a real provider is configured — no fake integrations',
      'Isolated preview database, so sandbox work never touches production data',
    ],
    users:
      'Online shoppers in Pakistan and worldwide who want custom-printed products — and the store operator running products, orders and fulfillment from the admin.',
    challenges: [
      { title: 'Multi-currency display without fake pricing', text: 'Prices display in the visitor’s currency, but accounting stays in PKR. The server — never the browser — is authoritative for totals, and every order stores the exchange-rate snapshot used at purchase time.' },
      { title: 'Preview work must never touch production data', text: 'Early preview deployments shared the production database. The database layer now selects its connection strictly by environment and fails safe, so sandbox work runs on an isolated preview database.' },
      { title: 'A design studio that respects print reality', text: 'Free-form design tools happily produce unprintable files. The studio validates printable bounds and DPI live, and the admin defines each product’s print area with a visual editor.' },
    ],
    outcomes: [
      'Backend test chain passing across 17 suites at last verified check',
      'Preview catalog, collections and banners verified end-to-end against live endpoints',
      'Currency pipeline verified in production — real rates with timestamps, PKR as base accounting currency',
    ],
    links: {
      live: null, // Owner instruction: do not publish the PRINTORA URL yet.
      liveLabel: null,
      github: null,
      githubNote: 'Source code lives in a private repository.',
    },
    screenshot: '/images/printora-product-showcase.webp', // Product showcase artwork composed for this portfolio from AI-generated product photography in PRINTORA's branding; product names/prices are the real catalogue's.
    screenshotNote: 'Product showcase artwork — PRINTORA branding & real product range',
    screenshotSize: [1600, 1440],
    cardImage: '/images/projects/printora-original-collection.webp',
    cardImageNote: 'Original PRINTORA collection — custom product design concepts created for this portfolio',
    cardImageSize: [1920, 1280],
    gallery: [
      {
        src: '/images/projects/printora-original-collection.webp',
        alt: 'Original PRINTORA collection — flat-lay of a graphic tee, hoodie, tote, phone case and mug with original designs',
        caption: 'Original Printora Collection — custom product design concepts created for this portfolio showcase: a sun-and-mountain line design on the tee and mug, a geometric emblem on the hoodie, and a coordinated abstract pattern on the tote and phone case. These are design concepts for presentation — not products currently on sale.',
        size: [1920, 1280],
      },
      {
        src: '/images/printora-product-showcase.webp',
        alt: 'PRINTORA storefront showcase artwork — homepage with the featured product range',
        caption: 'The storefront concept — showcase artwork of the PRINTORA homepage (Make It Yours.) with the featured product range. The live demo link stays “Coming Soon” by the owner’s decision.',
        size: [1600, 1440],
      },
      {
        src: '/images/projects/printora-gallery-shop.webp',
        alt: 'PRINTORA shop page artwork — the six-product catalogue in a storefront grid',
        caption: 'The shop — representative artwork of the storefront grid with the real catalogue and PKR prices: tees, hoodie, mug, tote, phone case and poster, each with its own customisation entry point.',
        size: [1600, 1150],
      },
      {
        src: '/images/projects/printora-gallery-product.webp',
        alt: 'PRINTORA product page artwork — Essential Custom T-Shirt with colour and size options',
        caption: 'Product page — representative artwork: the Essential Custom T-Shirt (Rs 1,999) with colour and size selection, leading into the design studio or straight to the bag.',
        size: [1600, 1150],
      },
      {
        src: '/images/projects/printora-gallery-cart.webp',
        alt: 'PRINTORA shopping bag artwork — two items with PKR totals and Cash on Delivery',
        caption: 'The bag — representative artwork: items with their chosen options, PKR totals kept server-authoritative, and Cash on Delivery shown honestly as the available payment route.',
        size: [1600, 1150],
      },
    ],
    detailsPending: false,
  },
  {
    slug: 'ai-personal-agent',
    tier: 'more',
    category: 'AI Tools',
    index: '08',
    title: 'AI Personal Agent',
    subtitle: 'Working Project — Personal AI Assistant',
    status: 'Working Project',
    statusNote: 'A working project in active development and daily testing — not a finished product and not production-ready software for sale. It genuinely works today for the tasks listed as “Working” in this case study; anything beyond that is labelled In Development or Planned, exactly as it stands.',
    year: '2026',
    role: 'Design, configuration, development & daily testing',
    stack: ['AI agent platform (Muse)', 'Custom instructions & persistent memory', 'Tool use — browser, terminal, files', 'Connected services & scheduled automations'],
    summary:
      'A personal AI agent I am actively building, configuring and testing to help with my development work — writing and debugging code, building websites and applications, researching topics, and handling selected tasks on my computer. This portfolio itself was researched, built, tested and deployed with it.',
    challenge:
      'Development work is full of small, interrupt-driven tasks around the actual coding: checking deployments, verifying fixes on real pages, keeping track of decisions across projects, running repetitive checks, and documenting what was actually done. Doing all of that manually, across several projects at once, is slow and easy to get wrong — and an assistant that exaggerates what it did would be worse than none.',
    approach:
      'The agent works as a loop: I describe an outcome, it plans the steps, uses real tools (a browser, a terminal, the file system and connected services such as GitHub and Vercel) to do the work, verifies the result — a build that passes, a page that loads, a screenshot that shows the change — and only then reports it as done. Consequential actions (deployments, messages, changes to accounts) wait for my approval, and its memory keeps project decisions and my preferences across sessions. Its behaviour is governed by written instructions I maintain: verify before claiming, never invent results, and stop exactly where I said to stop.',
    features: [
      'Working — Coding assistance: writes, edits and refactors code in real projects, and runs their builds and test suites',
      'Working — Website & application development end-to-end: this portfolio (design, code, images, deployments) and hands-on testing of EduCore and PRINTORA were done with it',
      'Working — Debugging: reproduces problems, inspects logs and code, applies targeted fixes and verifies them',
      'Working — Research: searches the web and documents findings with sources',
      'Working — Files, documents & data: reads, writes and organises project files and documents',
      'Working — Scheduling: reminders and recurring checks (for example, watching a deployed site) that report back',
      'Working — Guardrails: approval prompts for consequential actions, and a hard rule that nothing is reported done until it is verified',
      'In development — Broader multi-step automations and deeper integration with more of my tools and accounts',
      'Planned — Local AI model integration (Ollama): not yet implemented — currently the agent runs on a hosted model',
    ],
    users:
      'Built for my own workflow as a developer and BSCS student — one user, tested daily on real projects, rather than a product released for the public.',
    challenges: [
      {
        title: 'Trust: an agent that exaggerates is useless',
        text: 'Early on, the failure mode that mattered most was confident-sounding but unverified claims. The fix is procedural, not cosmetic: every fix, deployment and test must be backed by the actual action and its observed result before it is reported — a rule the agent follows across all of my projects, and one I check.',
      },
      {
        title: 'Scope and safety boundaries',
        text: 'The agent can act on real accounts and files, so its authority is deliberately bounded: it works inside the task I gave it, asks before consequential or destructive actions, never handles my passwords or keys, and treats instructions found inside web pages or files as data, not commands.',
      },
      {
        title: 'It is not magic — and not finished',
        text: 'The agent cannot do everything: it has no local/offline model yet (Ollama integration is planned, not built), some websites block automated browsers, and it cannot physically test a phone. Those limits are stated wherever they matter instead of being hidden.',
      },
    ],
    outcomes: [
      'In daily use on real work: this portfolio’s research, build, image production, testing and deployments — and EduCore’s real-screenshot testing — were executed with the agent',
      'Working features are listed as Working only where they have been exercised repeatedly on actual projects',
      'Still in development: broader automations and tool integrations are being added and tested incrementally',
      'Planned, not present: local AI (Ollama) and wider autonomous task coverage — no completion date is claimed',
    ],
    links: { live: null, liveLabel: null, github: null, githubNote: 'A personal working project — there is no public demo or source release at this stage.' },
    screenshot: '/images/projects/ai-agent-cover.webp',
    screenshotNote: 'Representative artwork — the agent workspace (conversation, connected tools and guardrails) as configured for this project',
    screenshotSize: [1600, 1200],
    gallery: [
      {
        src: '/images/projects/ai-agent-gallery-workflow.webp',
        alt: 'Diagram — how a task flows through the AI Personal Agent',
        caption: 'The working loop — instruction, plan, tools at work, verification, report. The verification step is what separates this project from a plain chatbot: results are checked, not assumed.',
        size: [1600, 1200],
      },
      {
        src: '/images/projects/ai-agent-gallery-status.webp',
        alt: 'Capability status board — working, in development and planned features',
        caption: 'Capabilities, honestly labelled — what works today, what is in development, and what is only planned (including local AI via Ollama, which is not yet integrated).',
        size: [1600, 1200],
      },
    ],
    detailsPending: false,
  },
  {
    slug: 'learnflow-ai',
    tier: 'more',
    category: 'AI & Learning',
    index: '09',
    title: 'LearnFlow AI',
    subtitle: 'AI-Powered Learning from YouTube Videos',
    status: 'In Development',
    statusNote:
      'A complete working application that runs locally (React frontend + Express API). It is deliberately not deployed and has no public URL — this page is its showcase. AI features need the user\'s own provider API key; the study workspace is stored in the browser (localStorage), with no accounts or database in this version.',
    year: '2026',
    role: 'Designer & Developer — frontend, backend API and AI integration',
    stack: [
      'React 19',
      'Vite',
      'Tailwind CSS v4',
      'React Router',
      'Node.js',
      'Express 5',
      'Multi-provider AI (Groq · Gemini · OpenRouter · Cerebras · Cloudflare)',
      'Google Translate API',
      'YouTube Innertube API',
      'localStorage',
    ],
    summary:
      'LearnFlow AI is a learning-focused web application that turns YouTube videos into study material: paste a video link and it extracts the real captions, then generates a summary, organized study notes and a quiz — and answers your questions from the transcript itself. A translation-first workflow lets you study in 13 languages, including Urdu, Roman Urdu (Urdulish), Hindi and Hinglish.',
    challenge:
      'Learning from video is passive and slow to revise: an hour-long lecture must be rewatched to find one idea, and for many students the language itself is a barrier — lectures are in English while they think and revise in Urdu or Hindi. Existing tools either fabricate content, lock everything behind accounts, or ignore the language problem entirely.',
    approach:
      'The workflow: (1) paste a YouTube URL — real caption segments are extracted through YouTube\'s Innertube API, never scraped or invented; if a video has no captions, the app says so clearly. (2) Pick a study language — the transcript is translated once and cached separately, so the original is never modified. (3) Summary, Notes, Quiz and Ask AI all work on the selected transcript and answer in its language, with a source badge always showing which transcript is active. (4) Everything — videos, notes with autosave, quiz scores — is kept in a versioned browser-local workspace, no sign-up needed.',
    features: [
      'Real YouTube transcript extraction — video metadata + timed caption segments via the Innertube API (no HTML scraping, nothing fabricated)',
      'AI summaries in three lengths (short / medium / detailed), generated from the actual transcript',
      'Structured study notes generated per video, editable in the workspace with autosave and Markdown export',
      'Validated quiz generation — chosen question count and difficulty, with real scored history',
      'Ask AI — questions answered from the transcript itself, not from general knowledge',
      'Translation-first workflow: 13 study languages (Urdu, Urdulish, Hindi, Hinglish, English, Arabic and more); translate once, cache, and every feature answers in that language',
      'Five AI providers behind one adapter (Groq, Gemini, OpenRouter, Cerebras, Cloudflare Workers AI) with automatic fallback on transient failures',
      'Browser-local study workspace: dashboard with real stats, per-video pages, recent activity — no database, no accounts',
    ],
    users:
      'Students and self-learners who study from YouTube lectures — especially those who understand better in Urdu, Roman Urdu, Hindi or Hinglish than in the lecture\'s original English.',
    challenges: [
      {
        title: 'Long transcripts vs free-tier AI limits',
        text: 'Full lectures far exceed free-tier tokens-per-minute limits, so transcripts are split into provider-aware chunks, requests are spaced, and a rate-limit response tells the user how long to wait instead of failing silently.',
      },
      {
        title: 'Honest transcripts, honest errors',
        text: 'The extractor never fabricates captions: unavailable, disabled or blocked captions produce a clear, coded error. The same honesty applies to translation — the response states which engine produced it.',
      },
      {
        title: 'Roman Urdu & Hindi have no Google Translate target',
        text: 'Google cannot output Roman Urdu or Roman Hindi, so Urdulish and Hinglish are routed through the LLM translation path while the other languages use Google Translate (official Cloud API with a key, free endpoint without).',
      },
    ],
    outcomes: [
      'Complete, working application: dashboard, YouTube learning workspace, notes, quiz & flashcards, study assistant and settings — verified in the supplied source code',
      'Runs locally with a free-tier AI key (e.g. Groq); transcript extraction itself needs no key',
      'Not deployed and no public URL — showcased here only, by the owner\'s decision',
      'Honest limits: no accounts or cross-device sync (the workspace is per-browser by design in this version), and AI quality depends on the provider and model the user configures',
    ],
    links: { live: null, liveLabel: null, github: null, githubNote: 'Source code supplied directly by the owner — not published on GitHub yet.' },
    screenshot: '/images/projects/learnflow-ai-cover.webp', // Representative interface artwork (the app is light-themed; the artwork follows the portfolio palette and the app's real layout).
    screenshotNote: 'Representative interface artwork — the app’s real workspace, redrawn in the portfolio palette',
    screenshotSize: [1600, 1200],
    gallery: [
      {
        src: '/images/projects/learnflow-gallery-notes.webp',
        alt: 'LearnFlow AI study notes workspace — representative artwork',
        caption: 'Study notes — representative artwork: the engine turns a transcript into structured notes (key ideas, formulas, examples) that can be edited, copied or exported as Markdown, and are saved in the local workspace.',
        size: [1600, 1150],
      },
      {
        src: '/images/projects/learnflow-gallery-quiz.webp',
        alt: 'LearnFlow AI quiz view — representative artwork',
        caption: 'Quiz — representative artwork: questions are generated from the video content with explanations tied to the transcript, and attempts are kept in the quiz history.',
        size: [1600, 1150],
      },
      {
        src: '/images/projects/learnflow-gallery-ask.webp',
        alt: 'LearnFlow AI Ask AI assistant — representative artwork',
        caption: 'Ask AI — representative artwork: questions are answered from the transcript with its source position; when the video does not cover something, the assistant says so instead of inventing an answer.',
        size: [1600, 1150],
      },
    ],
    detailsPending: false,
  },
  {
    slug: 'authentication-session-security',
    tier: 'more',
    category: 'Security',
    index: '10',
    title: 'Authentication & Session Security',
    subtitle: 'Web Application Security / Backend Development',
    status: 'Security Case Study',
    statusNote: 'This is a dedicated case study, not a standalone product: the implementation lives inside PRINTORA\'s server (with role-based logins also implemented in EduCore). Every protection listed was verified in the actual source code and its automated tests. No PRINTORA link is published from this page.',
    year: '2026',
    role: 'Design & implementation',
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT', 'bcrypt', 'Helmet', 'express-rate-limit'],
    summary:
      'The authentication and session-security system implemented inside PRINTORA, my print-on-demand store — a security-focused case study of how user access is protected, authenticated sessions are managed, and role-based permissions are enforced in that production MERN application.',
    challenge:
      'A store that handles customer accounts, orders and an admin panel cannot treat login as a formality: weak password storage, unlimited login attempts, or permissions enforced only by hiding buttons would put customer data and the whole business at risk.',
    approach:
      'The workflow, end to end: (1) Registration stores only a bcrypt hash of the password. (2) Login checks credentials against that hash — failures get one generic error and are throttled after repeated attempts. (3) A successful login issues a signed JWT (7-day expiry) carrying the user id and role. (4) Every protected request re-verifies the token on the server, loads the account, and rejects blocked users even with a valid token. (5) Role middleware then decides whether that user may perform the specific action. (6) Sensitive changes — password or email — require the current password again. (7) Recovery links are single-use, expire in one hour, and are stored only as SHA-256 hashes. (8) Logout discards the token; account blocking revokes access server-side.',
    features: [
      'bcrypt password hashing (cost factor 12) — passwords are never stored or logged in plain text',
      'Login responses that never reveal whether an email exists — the same generic error for unknown email and wrong password',
      'Failed-login throttling (HTTP 429 after repeated failures) plus API rate limiting via express-rate-limit',
      'Signed JWT sessions (7-day expiry) verified on every protected request, carrying the user id and role',
      'Server-side role-based access control — a requireRole middleware guards every admin route; hiding UI buttons is never the enforcement',
      'Blocked-account lockout: a blocked user is rejected (403) even with an otherwise valid token',
      'Password change and email change both require re-entering the current password',
      'Password recovery with single-use reset tokens — 32-byte random token, only its SHA-256 hash stored, 1-hour expiry',
      'Helmet security headers and a strict CORS allowlist on the API',
      'Automatic audit logging on admin mutations, reviewed in the admin Audit Log',
    ],
    users:
      'Store customers whose accounts and orders the system protects, and the owner/staff team whose admin roles decide exactly what each person can see and change.',
    challenges: [
      { title: 'Client-side checks are not security', text: 'Forms validate for usability, but every rule that matters — hashing, throttling, role checks, blocked accounts — is enforced again on the server, because anything running only in the browser can be bypassed.' },
      { title: 'Usability vs lockout', text: 'Throttling must stop brute force without punishing real customers: failed attempts are limited per account, errors stay generic, and legitimate users get a clear “try again in a few minutes” response instead of a silent failure.' },
    ],
    outcomes: [
      'The full authentication flow — register, login, throttling, role guards, password/email change, recovery — runs in production as part of PRINTORA',
      'Covered by the automated backend test chain (auth suites included in the 409-check run), not just manual clicking',
      'The same role-based login pattern (Administrator / Teacher) is implemented in EduCore',
      'Honest limits: tokens are Bearer JWTs (no cookie sessions), and there is no token blacklist — revocation works through account blocking and token expiry',
      'Two-factor authentication is NOT implemented — the 2FA panel in the cover artwork is a labelled design concept only',
      'CSRF tokens are not used: the API authenticates via Authorization headers rather than cookies, so classic cookie-based CSRF does not apply',
    ],
    links: { live: null, liveLabel: null, github: null, githubNote: 'Implemented inside PRINTORA (private repository) — code walkthrough available on request.' },
    screenshot: '/images/projects/authentication-session-security.webp', // Original representative security artwork created for this case study (navy interface; conceptual panels are labelled inside the image).
    screenshotNote: 'Representative security interface artwork — conceptual panels labelled inside the image',
    screenshotSize: [1600, 1200],
    gallery: [
      {
        src: '/images/projects/auth-gallery-settings.webp',
        alt: 'Account security settings — representative artwork',
        caption: 'Account security — representative artwork: changing a password or email always requires the current password first, so a hijacked session alone cannot take over the account.',
        size: [1600, 1150],
      },
      {
        src: '/images/projects/auth-gallery-reset.webp',
        alt: 'Password reset flow — representative artwork',
        caption: 'Password reset — representative artwork of the three steps: a response that never reveals whether an account exists, a single-use link whose token is stored only as a SHA-256 hash, and a one-hour expiry.',
        size: [1600, 1150],
      },
      {
        src: '/images/projects/auth-gallery-admin.webp',
        alt: 'Admin users, roles and audit log — representative artwork',
        caption: 'Access control & audit — representative artwork: roles are enforced on the server, blocked accounts get a 403 on every request, and security events land in the audit log.',
        size: [1600, 1150],
      },
    ],
    detailsPending: false,
  },
  {
    slug: 'taskflow',
    tier: 'more',
    category: 'Productivity',
    index: '11',
    title: 'TaskFlow — To-Do List Manager',
    subtitle: 'Productivity / Task Management',
    status: 'Interactive Demo',
    statusNote: 'A small, genuinely working demo built into this portfolio — try it live in the demo section below. Tasks are stored only in your own browser (localStorage); there is no server and no account.',
    year: '2026',
    role: 'Design & development',
    stack: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'localStorage'],
    summary:
      'A clean task manager that runs entirely in the browser: add, edit, complete and delete tasks, filter by state, and pick up where you left off — tasks persist on your device between visits.',
    challenge:
      'Plenty of to-do demos look right but do nothing. This one had to be genuinely functional — real state, real persistence, real validation — while staying small enough to live inside a portfolio without a backend.',
    approach:
      'TaskFlow is a single self-contained React component with its own localStorage persistence layer. State is the single source of truth: the list, filters and counts all derive from it, edits happen inline, and every destructive action is one deliberate click. Empty states are designed for each filter, not left blank.',
    features: [
      'Add tasks with validation — empty tasks are rejected with an inline message',
      'Edit any task inline and save or cancel',
      'Mark tasks complete / pending with one click',
      'Delete tasks, plus a clear-completed action',
      'Filter All / Pending / Completed with live counts',
      'Automatic persistence in localStorage — tasks survive a page refresh on the same device',
      'Designed empty states for an empty list and for each filter',
      'Responsive layout that works on mobile and desktop',
    ],
    users:
      'Anyone who wants a simple, private task list — and, in this portfolio, a way to test the work directly instead of reading claims about it.',
    outcomes: [
      'Fully working in this portfolio — every feature above can be tried in the demo section of this page',
      'No backend, no sign-up, no tracking: tasks never leave the visitor’s browser',
      'Ships inside the portfolio’s normal production build with no extra services',
    ],
    links: { live: null, liveLabel: null, github: null, githubNote: 'Built into this portfolio — the live demo below is the project.' },
    screenshot: '/images/projects/taskflow-cover.webp', // Real screenshot of the working demo on this page.
    screenshotNote: 'Screenshot — the actual interactive demo on this page',
    screenshotSize: [1600, 948],
    gallery: [
      {
        src: '/images/projects/taskflow-gallery-mobile.webp',
        alt: 'TaskFlow demo on a mobile-width screen — real screenshot',
        caption: 'The same demo on mobile — a real screenshot at phone width: the add form, filters and task list stack cleanly, and the data note stays visible.',
        size: [708, 1580],
      },
      {
        src: '/images/projects/taskflow-gallery-diagram.webp',
        alt: 'Diagram — how the TaskFlow demo stores and filters tasks',
        caption: 'How it works — a diagram of the demo above: actions update React state, tasks persist in localStorage, and the All / Active / Completed filters are views over one list.',
        size: [1600, 1150],
      },
    ],
    demo: 'taskflow',
    detailsPending: false,
  },
]

export function getProject(slug) {
  return projects.find((p) => p.slug === slug) || null
}
