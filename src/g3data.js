// G3 Sell content. Port of design/dir-g3-sell/interactive.html.
export const A = (p) => `${import.meta.env.BASE_URL}assets/${p}`;

export const CONFIG = {
  PRICES: {
    PHP_WEB: "\u20B115,000", USD_WEB: "$400",
    PHP_CRM: "\u20B140,000", USD_CRM: "$1,200",
    PHP_IT: "\u20B15,000", USD_IT: "$150",
  },
  EMAIL: "jeoffreysherren01@gmail.com",
  MESSENGER_URL: "https://m.me/jeoffxera",
  WHATSAPP_URL: "https://wa.me/639245794150",
};

export const SECTIONS = ["about", "services", "work", "process", "career", "skills", "faq", "contact"];

export const NAV = [
  ["about", "About"], ["services", "Services"], ["work", "Work"],
  ["process", "Process"], ["faq", "FAQ"], ["contact", "Contact"],
];

export const RAIL = [
  ["about", "About"], ["services", "Services"], ["work", "Work"], ["process", "Process"],
  ["career", "Career"], ["skills", "Stack"], ["faq", "FAQ"], ["contact", "Contact"],
];

export const SEMINARS = [
  "UI/UX Development \u00B7 May 2023", "Data Analytics \u00B7 Feb 2024", "Cyber Security Buff \u00B7 Apr 2024",
  "Network Modernization, AIOps \u00B7 May 2024", "DDoS Protection \u00B7 Aug 2024",
  "Cybersecurity and AI \u00B7 Sep 2024", "Secured Blockchain Solutions \u00B7 Sep 2024", "Cyber Warfare \u00B7 Oct 2024",
];

export const SERVICES = [
  {
    id: "svc-web", tag: "Service 01", title: "Business Website", key: "WEB", need: "Business Website",
    who: "Clinics, shops, trainers and local service businesses that want to look trustworthy and get more inquiries or bookings.",
    items: [
      "Responsive design for phones and desktop",
      "Pages written around your services and one clear call to action",
      "Contact or booking form that reaches you",
      "SEO basics and a fast-loading build",
      "Launch, handover and a short how-to guide",
    ],
  },
  {
    id: "svc-crm", tag: "Service 02", title: "Custom CRM / Admin System", key: "CRM", hot: true, need: "Custom CRM / Admin System",
    who: "Teams tracking leads, clients, stock or staff in spreadsheets and chat threads, and losing time or sales to it.",
    items: [
      "Leads, quotes and client records in one place",
      "Role-based access for each team member",
      "Dashboards and reports you can act on",
      "Search, filters and exports",
      "Database design, deployment and team walkthrough",
    ],
  },
  {
    id: "svc-it", tag: "Service 03 \u00B7 monthly", title: "Maintenance and IT Support", key: "IT", monthly: true,
    need: "Maintenance and IT Support (monthly)",
    who: "Businesses that already have a site or system and want one person to keep it running and fix things fast.",
    items: [
      "Updates, bug fixes and backups",
      "Content and small feature changes",
      "Speed and uptime checks",
      "Troubleshooting and day-to-day IT support",
      "One monthly check-in on what changed",
    ],
  },
];

const T = (p) => A(`thumbs/${p}`);

// kind "cs" = case study (wide). kind "more" = more work, "mini" = compact card.
export const PROJECTS = [
  {
    id: "vsite", cat: "sites", kind: "cs", tag: "Case study \u00B7 Website", title: "Vitech Solar website",
    role: "Freelance: design and full-stack", bar: "VITECH SOLAR", name: "Vitech Solar website",
    figs: [
      { label: "Homepage", src: A("vitech/vitech-1.png"), alt: "Vitech Solar homepage: hero 'Lower your electricity bill with solar', trust strip and savings calculator" },
      { label: "Packages", src: A("vitech/vitech-2.png"), alt: "Vitech Solar hybrid package table from 6 kW to 100 kW plus" },
    ],
    problem: "A solar EPC business serving residential, commercial and industrial customers needed a site that shows what solar can save them and earns trust before they call.",
    built: "A savings calculator, a hybrid package table from 6 kW to 100 kW+, a Track my project page, chat, and a trust strip (SEC registered, Tier 1 panels, 25-year panel warranty, 12-month workmanship warranty).",
    stack: [["Design + full-stack", 0], ["TypeScript", 1], ["Next.js", 1], ["Node.js", 1], ["Prisma", 1], ["Supabase", 1], ["GitHub", 1]],
    tools: ["Windsurf (AI IDE)"],
    links: [["https://vitechsolar.com", "vitechsolar.com"]],
  },
  {
    id: "crm", cat: "systems", kind: "cs", crm: true, tag: "Case study \u00B7 System", title: "Vitech Solar CRM",
    role: "Freelance: design and full-stack", bar: "VITECH CRM / SAMPLE", name: "Vitech Solar CRM",
    mock: true,
    problem: "A solar EPC business needed one place to follow every lead from first contact to turned over, and to see how fast each agent replies.",
    built: "Modules for Leads, Quotes, Projects, Finance, Clients, Warehouse, Compliance and Team, with role homes for Finance, SI, Warehouse and Affiliate. A sales funnel, first-reply time per agent flagged red past 15 minutes, a lead source breakdown, and Ctrl K global search.",
    stack: [["Design + full-stack", 0], ["TypeScript", 1], ["Next.js", 1], ["Node.js", 1], ["Prisma", 1], ["Supabase", 1], ["GitHub", 1]],
    tools: ["Windsurf (AI IDE)"],
    note: "Private client system, no public link. The picture is a mock, not the real app.",
  },
  {
    id: "primo", cat: "sites", kind: "cs", tag: "Case study \u00B7 Course site", title: "Primo Trading Club",
    role: "Freelance: design and full-stack", bar: "PRIMO TRADING CLUB", name: "Primo Trading Club",
    figs: [
      { label: "Home", src: A("primo/primo-1.png"), alt: "PRIMO Price-Action Masterclass homepage on a warm cream and gold design" },
      { label: "Screen 2", src: A("primo/primo-2.png"), alt: "Primo Trading Club course screen" },
      { label: "Screen 3", src: A("primo/primo-3.png"), alt: "Primo Trading Club learning screen" },
    ],
    problem: "A price-action trading course (Candlestick Academy x Primo) needed to deliver recorded video lessons and let students pick up where they left off.",
    built: "6 modules and 18 topics with lifetime access and continue-watching progress, chart breakdowns, webinar replays, a trading checklist and journal, study resources and an Admin area, in a warm cream and gold design with animated candlestick charts.",
    stack: [["Design + full-stack", 0], ["React", 1], ["HTML", 1], ["CSS", 1], ["Supabase", 1], ["GitHub", 1]],
    links: [["https://primotradingclub.com", "primotradingclub.com"]],
  },
  {
    id: "jersa", cat: "systems", kind: "cs", seg: true, tag: "Case study \u00B7 ERP", title: "JERSA ERP",
    role: "Solo: architecture, design system, development", bar: "JERSA ERP", name: "JERSA ERP",
    figs: [
      { label: "Admin portal", src: A("g3/jersa-admin.png"), alt: "JERSA ERP admin dashboard: employees, attendance, payroll, inventory, sales and trend charts" },
      { label: "Employee portal", src: A("g3/jersa-employee.png"), alt: "JERSA employee portal: clock in and out, leave balance, attendance calendar, announcements" },
    ],
    problem: "A business needs HR, payroll, inventory and point-of-sale in one platform, with payroll that follows real Philippine deductions (SSS, PhilHealth, Pag-IBIG, tax).",
    built: "Two role-based interfaces, an admin portal and an employee portal, covering attendance, leave, announcements, payroll, inventory, sales and trend charts. Screens show demo data.",
    stack: [["Vanilla JavaScript", 0], ["LocalStorage data layer", 0], ["No backend", 0]],
    links: [["https://yendevs.github.io/JersaERP/", "open console"], ["https://github.com/yendevs/JersaERP", "source"]],
  },
  {
    id: "pawcare", cat: "systems health", kind: "more", title: "PawCare Pro", role: "Freelance: architecture, backend, full-stack",
    bar: "PAWCARE PRO", name: "PawCare Pro",
    figs: [
      ["Dashboard", "pawcare-dashboard", "dashboard"], ["Patients", "pawcare-patients", "patient list"],
      ["Exam record", "pawcare-examrecord", "exam record"], ["Billing", "pawcare-billing", "billing"],
      ["Client portal", "pawcare-clientportal", "client portal"], ["Permissions", "pawcare-permissions", "role permissions"],
      ["Audit log", "pawcare-auditlog", "audit log"],
    ].map(([label, f, w]) => ({ label, src: A(`pawcare/${f}.jpg`), alt: `PawCare Pro ${w}` })),
    desc: "A full clinic management system for vet practices: SOAP medical records, point-of-sale billing, inventory, confinement, a client portal, and role-based access enforced at the database level.",
    chips: ["Flutter", "Supabase", "Offline-first"],
  },
  {
    id: "ib", cat: "sites", kind: "mini", title: "Infinite Beauty", bar: "INFINITE BEAUTY", name: "Infinite Beauty",
    role: "E-commerce \u00B7 HTML, CSS, JS, PHP, MySQL", figs: [{ src: T("ib-thumb.jpg"), alt: "Infinite Beauty website" }],
    desc: "E-commerce rebuild for a beauty and self-care brand: full catalog, cart and checkout replacing a browsing-only page.",
    links: [["https://infinitebeautyraquel.com/", "infinitebeautyraquel.com"]],
  },
  {
    id: "spira", cat: "sites", kind: "mini", title: "SPIRA Sales Corporation", bar: "SPIRA SALES CORP", name: "SPIRA Sales Corporation",
    role: "B2B \u00B7 TOTO fixtures distributor", figs: [{ src: T("spira-thumb.jpg"), alt: "SPIRA Sales Corporation website" }],
    desc: "Corporate catalog site for the Philippine distributor of TOTO bathroom fixtures, built for contractors and developers researching specs.",
    links: [["https://www.spirasalescorp.com/home", "spirasalescorp.com"]],
  },
  {
    id: "merak", cat: "sites health", kind: "mini", title: "Merak Wellness Center", bar: "MERAK WELLNESS", name: "Merak Wellness Center",
    role: "Healthcare \u00B7 WordPress, Elementor", figs: [{ src: T("merak-thumb.jpg"), alt: "Merak Wellness Center website" }],
    desc: "A calm, trustworthy brand site for a therapy and alternative healing practice.",
    links: [["https://merakwellnesscenter.com/", "merakwellnesscenter.com"]],
  },
  {
    id: "mfs", cat: "sites health", kind: "mini", title: "Maternal Fetal Specialist", bar: "MATERNAL FETAL SPECIALIST", name: "Maternal Fetal Specialist",
    role: "Healthcare \u00B7 WordPress, Elementor", figs: [{ src: T("mfs-thumb.jpg"), alt: "Maternal Fetal Specialist website" }],
    desc: "Dense clinical content for a maternal-fetal medicine practice, organized for patients and referring providers.",
    links: [["https://mfsofva.com/", "mfsofva.com"]],
  },
  {
    id: "bright", cat: "sites health", kind: "mini", title: "BrightSmile Dental", bar: "BRIGHTSMILE DENTAL", name: "BrightSmile Dental",
    role: "Healthcare \u00B7 Webflow", figs: [{ src: T("brightsmile-thumb.jpg"), alt: "BrightSmile Dental Webflow site" }],
    desc: "A booking-first Webflow build for a dental practice.",
  },
  {
    id: "coach", cat: "sites", kind: "mini", title: "CoachKai Fitness", bar: "COACHKAI FITNESS", name: "CoachKai Fitness",
    role: "Services \u00B7 Webflow", figs: [{ src: T("coachkai-thumb.jpg"), alt: "CoachKai Fitness Webflow site" }],
    desc: "A higher-energy Webflow build for a fitness coaching brand.",
  },
  {
    id: "lavish", cat: "sites health", kind: "mini", title: "Lavish Rejuvenations", bar: "LAVISH REJUVENATIONS", name: "Lavish Rejuvenations",
    role: "Healthcare \u00B7 HTML, CSS, JS", figs: [{ src: T("lavish-thumb.jpg"), alt: "Lavish Rejuvenations landing page" }],
    desc: "Landing page for a skincare and body-contouring clinic that explains several treatments and drives inquiries.",
    links: [["https://lavishrejuvenations.com/", "lavishrejuvenations.com"]],
  },
  {
    id: "spark", cat: "sites", kind: "mini", title: "SparkClean", bar: "SPARKCLEAN / DEMO", name: "SparkClean",
    role: "Demo \u00B7 HTML, CSS, JS", figs: [{ src: T("sparkclean-thumb.jpg"), alt: "SparkClean booking-first demo page" }],
    desc: "A static booking-first landing page demo built to test layout before a client committed to a full build.",
    links: [["https://jeoffnocaps.github.io/sparkclean-demo/", "live demo"]],
  },
  {
    id: "borrow", cat: "systems edu", kind: "mini", title: "Borrower's Equipment App", bar: "BORROWER'S EQUIPMENT APP",
    name: "Borrower's Equipment Application", role: "Internship \u00B7 PHP, MySQL",
    figs: [{ src: T("borrower-system-thumb.jpg"), alt: "Automated Borrower's Equipment Application" }],
    desc: "Tracks equipment loans and inventory, sends automated overdue email alerts and prints borrower slips. Built at T.I.P. ITSO to replace manual logs.",
  },
  {
    id: "pia", cat: "edu", kind: "mini", title: "Pottery Immersive Atelier", bar: "POTTERY IMMERSIVE ATELIER", name: "Pottery Immersive Atelier",
    role: "Capstone \u00B7 Unity, C#, VR", figs: [{ src: T("pottery-capstone-thumb.jpg"), alt: "Pottery Immersive Atelier VR capstone" }],
    desc: "VR pottery training system with tutorial and quest modes, grading and feedback. Defended with Tahanan Pottery & Studio.",
  },
  {
    id: "sabak", cat: "systems edu", kind: "mini", title: "SabakVA", bar: "SABAKVA / IN PROGRESS", name: "SabakVA",
    role: "In progress \u00B7 Flutter, Supabase", figs: [{ src: T("sabakva-thumb.jpg"), alt: "SabakVA training program app" }],
    desc: "A free training program for beginner developers.",
  },
];

export const FILTERS = [["all", "All"], ["systems", "Systems"], ["sites", "Websites"], ["health", "Healthcare"], ["edu", "Education / VR"]];

export const STEPS = [
  ["Message me", "Send a message for a free consultation chat. We talk about your business, your goal and what is not working today. No cost, no pressure."],
  ["Proposal and quote", "You get a written scope, a fixed quote and a timeline range, so you know what you are paying for."],
  ["Build with weekly updates", "I build in the open and send a short update every week, so you see progress and can steer early."],
  ["Launch and support", "We go live together, then I stay on for fixes and changes, on a monthly plan if you want one."],
];

export const GANTT = [
  ["r-vit", "Vitech Solar", "In-house IT \u00B7 Nov 2026 to Present", "95.35%", "4.65%", true],
  ["r-itso", "ITSO, T.I.P.", "IT Technician / Developer \u00B7 Jan to May 2026", "72.09%", "11.63%"],
  ["r-phl", "PH Lancers / Socials By John", "Lead Developer \u00B7 Nov 2025 to Feb 2026", "67.44%", "9.3%"],
  ["r-sbj", "Socials By John", "Web Developer \u00B7 Jan to Mar 2025", "44.19%", "6.98%"],
  ["r-wax", "We Are X", "Volunteer \u00B7 Jul to Aug 2023", "2.33%", "4.65%"],
  ["r-sam", "Sammy Studio", "Web Developer \u00B7 Jun to Aug 2023", "0", "6.98%"],
];

export const CAREER = [
  { id: "r-vit", role: "In-house IT", when: "NOV 2026 - PRESENT", live: true, org: "Vitech Solar", open: true,
    items: ["Built and runs the company website and sales CRM."], links: [["#p-vsite", "Vitech Solar website"], ["#p-crm", "Vitech Solar CRM"]] },
  { id: "r-itso", role: "IT Technician / Developer", when: "JAN 2026 - MAY 2026", org: "ITSO, Technological Institute of the Philippines", loc: "Cubao, Quezon City",
    items: ["Built the Automated Borrower's Equipment Application in PHP and MySQL: tracks equipment loans, monitors inventory, sends overdue notifications.", "IT support in computer laboratories: opening and closing labs, maintaining desktops, printers and projectors.", "Supported lab organization and compliance with IT policies."] },
  { id: "r-phl", role: "Lead Developer (Freelance)", when: "NOV 2025 - FEB 2026", org: "PH Lancers / Socials By John", loc: "Dasmari\u00F1as, Cavite (Remote)",
    items: ["Led digital, creative and technical work across client projects, including multimedia production and content creation.", "Technical support and troubleshooting for client-facing web projects under deadline pressure.", "Coordinated with teams and clients to scope requirements and manage delivery timelines."] },
  { id: "r-sbj", role: "Web Developer (Freelance)", when: "JAN 2025 - MAR 2025", org: "Socials By John", loc: "Novaliches, Quezon City",
    items: ["Built and supported web assets for a social media management and digital marketing agency serving aesthetics, med-spa and e-commerce clients.", "Collaborated on content and campaign work aimed at improving client visibility and engagement."] },
  { id: "r-wax", role: "Web Developer (Volunteer)", when: "JUL 2023 - AUG 2023", org: "We Are X", loc: "Remote",
    items: ["Front-end development support in a short-term volunteer engagement."] },
  { id: "r-sam", role: "Web Developer (Freelance)", when: "JUN 2023 - AUG 2023", org: "Sammy Studio", loc: "Remote",
    items: ["Developed an e-commerce site with integrated Payoneer payment processing for a freelance client."] },
];

const SHOP = "Shopify, Wix and GoHighLevel are on the resume; no project card here yet.";
const DES = "Figma, Photoshop, Canva, Google Analytics: design and analytics tools from the resume.";
export const SKILLS = [
  ["Languages", [
    ["HTML5 / CSS3", "spark lavish ib jersa"], ["JavaScript", "jersa spark lavish ib"], ["PHP", "ib borrow"], ["MySQL", "ib borrow"],
    ["React", "", "React: used to build this portfolio itself (Vite + React)."], ["C# (Unity)", "pia"]]],
  ["Platforms and CMS", [
    ["WordPress", "merak mfs"], ["Elementor", "merak mfs"], ["Webflow", "bright coach"],
    ["Shopify", "", SHOP], ["Wix", "", SHOP], ["GoHighLevel", "", SHOP]]],
  ["Apps and data", [
    ["Flutter", "pawcare sabak"], ["Supabase", "pawcare sabak"], ["PostgreSQL", "pawcare sabak"],
    ["TypeScript", "", "TypeScript is part of the current stack; see this site's source."]]],
  ["Tools and practice", [
    ["Git / GitHub", "jersa"], ["Figma", "", DES], ["Photoshop", "", DES]]],
];
export const PLAIN_CHIPS = ["Responsive design", "SEO and performance", "AI-assisted dev (Claude, Copilot)"];

export const FAQ = [
  ["How long does a project take?", "It depends on scope. Typical business websites take a few weeks, and custom systems take longer. After the free consultation chat you get a timeline range in writing, not a hard promise made before I know what you need."],
  ["How does payment work?", "PAY"],
  ["Do you do maintenance after launch?", "Yes. I offer a monthly Maintenance and IT Support plan: updates, fixes, backups, small changes and troubleshooting. You can also hire me for one-off changes whenever you need them."],
  ["Can you work with clients outside the Philippines?", "Yes. I work remotely and communicate in English, and I have worked with remote clients before. Calls, weekly updates and files all run online, so your location does not matter."],
  ["What do I need to prepare?", "Your logo and brand colors if you have them, a rough list of your services or what the system should do, any photos or text you want used, and examples of sites you like. If you already have a domain or hosting, bring that access too. Missing something? I will help you sort it out in our chat."],
  ["Which tools and platforms do you use?", "Custom PHP and MySQL for systems and admin panels, plus HTML, CSS and JavaScript, React, WordPress, Webflow and Shopify. I pick what fits your budget and how much you want to edit it yourself."],
];
