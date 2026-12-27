export const EMAIL = "Jeoffreysherren01@gmail.com";
export const A = (p) => `${import.meta.env.BASE_URL}assets/${p}`;

const FREELANCE = "Freelance: design and full-stack development";

// Featured work. Facts only from the brief, the previous site and projects-data.js.
export const featured = [
  {
    id: "vitech-crm",
    title: "Vitech Solar CRM",
    role: FREELANCE,
    visual: "crm",
    desc: "A CRM for a solar EPC business. Modules: Leads, Quotes, Projects, Finance, Clients, Warehouse, Compliance, Team. Role homes for Finance, SI, Warehouse and Affiliate. Sales funnel from New lead to Turned over, per-agent first-reply time flagged red past 15 minutes, a lead source breakdown, and Ctrl K global search.",
    chips: ["CRM", "Role homes", "Sales funnel", "Global search"],
    note: "Private client system, no public link. Mock dashboard with placeholder names and numbers only.",
  },
  {
    id: "vitech-site",
    title: "Vitech Solar website",
    role: FREELANCE,
    visual: "img",
    img: "vitech/vitech-1.png",
    alt: "Vitech Solar homepage: hero 'Lower your electricity bill with solar', trust strip and savings calculator",
    desc: "A solar EPC website for residential, commercial and industrial customers: a savings calculator, a hybrid package table from 6 kW to 100 kW+ with panel counts, inverter and battery, a Track my project page, chat, and a trust strip (SEC registered, Tier 1 panels, 25-year panel warranty, 12-month workmanship warranty).",
    chips: ["Savings calculator", "Hybrid packages", "Track my project", "Chat"],
    link: "https://vitechsolar.com",
    linkLabel: "vitechsolar.com",
  },
  {
    id: "primo",
    title: "Primo Trading Club",
    role: FREELANCE,
    visual: "img",
    img: "primo/primo-1.png",
    alt: "PRIMO Price-Action Masterclass homepage: 'Learn to read the market. Build your edge.' on a warm cream and gold design",
    desc: "A video-first price-action trading course site (Candlestick Academy x Primo). Learning flow: read the context, watch the process, build your playbook. Recorded video lessons (6 modules, 18 topics, lifetime access, continue-watching progress), chart breakdowns, webinar replays, a trading checklist, a trading journal, study resources, and an Admin area. Warm cream and gold editorial design with serif headlines and animated candlestick charts.",
    chips: ["Video lessons", "Progress tracking", "Admin area", "Editorial design"],
    link: "https://primotradingclub.com",
    linkLabel: "primotradingclub.com",
    extra: ["primo/primo-2.png", "primo/primo-3.png"],
  },
  {
    id: "pawcare",
    title: "PawCare Pro",
    role: "Freelance: architecture, backend, and full-stack development",
    visual: "img",
    img: "pawcare/pawcare-dashboard.jpg",
    alt: "PawCare Pro dashboard",
    desc: "A full clinic management system for vet practices: SOAP medical records, point-of-sale billing, inventory, confinement, a client portal, and role-based access enforced at the database level.",
    chips: ["Flutter", "Supabase", "Offline-first"],
  },
  {
    id: "jersa",
    title: "JERSA ERP",
    role: "Solo: architecture, design system, and development",
    visual: "erp",
    desc: "A workforce and business management platform covering HR, payroll, inventory and point-of-sale, with two role-based interfaces and real Philippine payroll math (SSS, PhilHealth, Pag-IBIG, tax).",
    chips: ["Vanilla JS", "Role-based", "Payroll"],
    link: "https://yendevs.github.io/JersaERP/",
    linkLabel: "open console",
    source: "https://github.com/yendevs/JersaERP",
  },
  {
    id: "ib",
    title: "Infinite Beauty",
    role: FREELANCE,
    visual: "img",
    img: "thumbs/ib-thumb.jpg",
    alt: "Infinite Beauty website",
    desc: "An e-commerce rebuild for a beauty and self-care brand: a full catalog, cart and checkout flow replacing a browsing-only page.",
    chips: ["E-commerce", "Mobile-first"],
    link: "https://infinitebeautyraquel.com/",
    linkLabel: "infinitebeautyraquel.com",
  },
];

export const clients = [
  { t: "SPIRA Sales Corporation", k: "B2B, TOTO fixtures", img: "Toto.png", url: "https://www.spirasalescorp.com/home", d: "A corporate site for the Philippine distributor of TOTO bathroom fixtures, built for contractors and developers doing product research." },
  { t: "Merak Wellness Center", k: "Healthcare", img: "merak-wellness.jpg", url: "https://merakwellnesscenter.com/", d: "A calm, trust-first brand site for a therapy and alternative healing practice." },
  { t: "Maternal Fetal Specialist", k: "Healthcare", img: "maternal.jpg", url: "https://mfsofva.com/", d: "Dense clinical content for a maternal-fetal medicine practice, organized so a worried parent can find what they need." },
  { t: "BrightSmile Dental", k: "Healthcare, Webflow", img: "BrightSmile.png", url: "https://webflow.com/design/brightsmile-dental-d26054?utm_medium=project_link&utm_source=designer&utm_content=brightsmile-dental-d26054", d: "A booking-first Webflow build for a dental practice." },
  { t: "CoachKai Fitness", k: "Services, Webflow", img: "CoachKai.png", url: "https://webflow.com/design/coachkai-fitness?utm_medium=project_link&utm_source=designer&utm_content=coachkai-fitness", d: "A high-energy Webflow build for a fitness coaching brand." },
  { t: "Lavish Rejuvenations", k: "Healthcare", img: "lr.jpg", url: "https://lavishrejuvenations.com/", d: "A landing page for a skincare and body-contouring clinic." },
  { t: "SparkClean", k: "Demo", img: "SparksClean.png", url: "https://jeoffnocaps.github.io/sparkclean-demo/", d: "A static booking-first demo for a cleaning service." },
  { t: "Borrower's Equipment Application", k: "PHP / MySQL, internship", img: "borrower-system.jpg", d: "Built during an internship at T.I.P. ITSO to replace manual equipment borrower logs." },
  { t: "Pottery Immersive Atelier", k: "Unity / VR, capstone", img: "pia-capstone.jpg", d: "A VR pottery education game with tutorial mode, quest mode and a grading system." },
  { t: "SabakVa", k: "Flutter, Supabase, in progress", img: "thumbs/sabakva-thumb.jpg", d: "A free training program for beginner developers, built in Flutter and Supabase." },
];

export const stack = [
  ["Applications and business systems", "Custom applications built around the way a business operates, from internal tools and dashboards to full business management systems.", ["Flutter", "Dart", "Supabase", "PostgreSQL"]],
  ["Web and digital experiences", "Websites and digital platforms built around their purpose: leads, brand, selling, or supporting a larger application.", ["HTML / CSS", "JavaScript", "TypeScript", "PHP", "WordPress", "Webflow"]],
  ["Data and integrations", "Databases, APIs, authentication, storage and third-party services so information moves where it needs to go.", ["REST APIs", "PostgreSQL", "Supabase", "Authentication", "API integrations"]],
  ["Delivery and long-term development", "Version control, deployment, maintenance and iterative improvements to keep projects usable as they grow.", ["Git / GitHub", "Deployment", "Cloud services", "Maintenance"]],
];

export const log = [
  ["2025 to now", "Freelance software developer", "Independent client work end to end: design, development, and delivery. PawCare Pro and JERSA ERP are the deepest builds, alongside live client sites spanning e-commerce, healthcare, and B2B."],
  ["2026", "IT tech intern, T.I.P. ITSO", "Built the Automated Borrower's Equipment Application in PHP and MySQL. Handled computer lab equipment support and general IT operations alongside it."],
  ["Capstone", "Pottery Immersive Atelier", "Led development and technical integration for a VR educational game, including tutorial flow, quest mode, and a grading and feedback system."],
  ["2025", "Lead developer, Socials By John", "Digital, creative, and technical work across client projects: troubleshooting, coordination, and the actual building."],
];

export const engage = [
  ["Build something new", "Start with an idea. End with a working system. From business websites to custom applications and internal tools, from concept through design, development and deployment."],
  ["Improve what already exists", "I can step into an existing website, application, or business system, understand how it works, and improve the parts that are slowing you down or holding the business back."],
  ["Solve a specific problem", "A manual process, disconnected data or a repetitive task may only need the right solution. I identify what is getting in the way and build the tool or workflow to fix it."],
];
