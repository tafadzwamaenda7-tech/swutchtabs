export const SITE = {
  name: "Tabline Studio",
  tagline: "Web agency · Harare",
  email: "hello@tablinestudio.co.zw",
  phone: "+263 77 000 0000",
  whatsapp: "263770000000",
  city: "Harare, Zimbabwe",
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  group: "build" | "run";
  items: string[];
  outcomes: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "websites",
    title: "Websites & Web Apps",
    short: "Fast marketing sites, online stores and custom web apps.",
    intro: "From a one-page launch site to a full customer portal, we design and engineer web products that load fast on local networks and convert visitors into enquiries.",
    group: "build",
    items: ["Business & landing sites", "E-commerce with local payments", "Customer portals & dashboards", "Booking & ordering systems"],
    outcomes: ["Mobile-first, low-data pages", "EcoCash & Paynow checkout", "Analytics from day one"],
  },
  {
    slug: "mobile-apps",
    title: "Mobile Apps",
    short: "Android and iOS apps that work even on patchy connections.",
    intro: "Cross-platform apps with offline support, push notifications and payment integrations — published to the Play Store and App Store for you.",
    group: "build",
    items: ["Android & iOS from one codebase", "Offline-first data sync", "Push notifications", "Store publishing"],
    outcomes: ["One codebase, two stores", "Works on budget phones", "Crash monitoring included"],
  },
  {
    slug: "brand-design",
    title: "Brand & Design",
    short: "Identity, UI/UX and visual systems that build trust.",
    intro: "A considered brand and interface makes a small business look established. We create logos, colour systems and product designs that hold together everywhere.",
    group: "build",
    items: ["Logo & identity", "UI/UX for web and mobile", "Brand guidelines", "Social media templates"],
    outcomes: ["Consistent look everywhere", "Ready-to-use asset kit", "Two revision rounds"],
  },
  {
    slug: "growth",
    title: "Growth & SEO",
    short: "Search, social and paid campaigns tied to real results.",
    intro: "We help the right customers find you — technical SEO, content planning and ad campaigns measured against enquiries, not vanity numbers.",
    group: "build",
    items: ["Technical & local SEO", "Google Business profile", "Social media management", "Meta & Google ads"],
    outcomes: ["Monthly plain-language reports", "Tracked enquiries", "No long lock-in contracts"],
  },
  {
    slug: "training",
    title: "Training & Skills",
    short: "Practical digital skills for teams, adults and kids.",
    intro: "Hands-on workshops that make your people confident with computers, productivity tools, code and AI — delivered on-site or online.",
    group: "build",
    items: ["Computer & office basics", "Coding clubs for kids", "AI tools workshops", "Staff upskilling programmes"],
    outcomes: ["Small, practical classes", "Certificates of completion", "Custom curriculum for teams"],
  },
  {
    slug: "ai-data",
    title: "AI & Data",
    short: "Chatbots, dashboards and automation for everyday work.",
    intro: "Put AI to work on real problems: answer customer questions on WhatsApp, summarise reports, and see your numbers on a live dashboard.",
    group: "build",
    items: ["WhatsApp & web chatbots", "Business dashboards", "Document automation", "Forecasting models"],
    outcomes: ["Hours saved each week", "Answers 24/7", "Your data stays yours"],
  },
  {
    slug: "operations",
    title: "Operations & Support",
    short: "Virtual assistants, IT helpdesk and managed support.",
    intro: "Keep the lights on without hiring a full IT department. We handle admin, helpdesk tickets, devices and accounts on a simple monthly plan.",
    group: "run",
    items: ["Virtual executive assistants", "IT helpdesk", "Email & domain management", "Device setup & security"],
    outcomes: ["Fast response times", "Predictable monthly cost", "One point of contact"],
  },
  {
    slug: "business-systems",
    title: "Business Systems",
    short: "Management systems for schools, SACCOs, retail and transport.",
    intro: "Replace spreadsheets and paper with a system built around how your organisation actually works — fees, members, stock, fleets and more.",
    group: "run",
    items: ["School management", "SACCO & microfinance", "Retail POS & stock", "Transport & fleet tracking"],
    outcomes: ["Role-based access", "Multi-currency (USD/ZWG)", "Exports & audit trails"],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
