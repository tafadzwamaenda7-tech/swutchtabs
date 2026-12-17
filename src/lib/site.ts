export const SITE = {
  name: "Swutch Tab",
  tagline: "Web agency - Harare",
  email: "tafadzwamaenda7@gmail.com",
  phone: "+263 78 668 2894",
  whatsapp: "263786682894",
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
    title: "Websites & Applications",
    short: "Custom websites, e-commerce, and web apps built for Zimbabwe.",
    intro:
      "From a one-page launch site to a full customer portal, we design and engineer web products that load fast on local networks and convert visitors into enquiries.",
    group: "build",
    items: ["Business & landing sites", "E-commerce with local payments", "Customer portals & dashboards", "Booking & ordering systems"],
    outcomes: ["Mobile-first, low-data pages", "EcoCash & Paynow checkout", "Analytics from day one"],
  },
  {
    slug: "mobile-apps",
    title: "Mobile & Business Systems",
    short: "Android/iOS apps, school management, retail POS, automation.",
    intro:
      "Cross-platform apps and business systems with offline support, notifications and payment integrations — built around how your organisation actually works.",
    group: "build",
    items: ["Android & iOS apps", "School management", "Retail POS & stock", "Automation & workflows"],
    outcomes: ["Works on budget phones", "Offline-first where needed", "Built for local operations"],
  },
  {
    slug: "brand-design",
    title: "Brand & Design",
    short: "Logo, UI/UX, and branding that make you look credible.",
    intro:
      "A considered brand and interface makes a small business look established. We create logos, colour systems and product designs that hold together everywhere.",
    group: "build",
    items: ["Logo & identity", "UI/UX for web and mobile", "Brand guidelines", "Social media templates"],
    outcomes: ["Consistent look everywhere", "Ready-to-use asset kit", "Two revision rounds"],
  },
  {
    slug: "seo",
    title: "Growth & SEO",
    short: "SEO, social media, and ads that actually deliver.",
    intro:
      "We make your business easy to find and hard to ignore — clean technical SEO, local search, and campaigns measured by enquiries, not likes.",
    group: "build",
    items: ["Technical & local SEO", "Social media management", "Meta & Google Ads", "Conversion tracking"],
    outcomes: ["Higher local visibility", "A clear cost per lead", "Plain-language reporting"],
  },
  {
    slug: "training",
    title: "Training & Skills",
    short: "Computer basics, coding for kids, AI workshops.",
    intro:
      "Hands-on workshops that make your people confident with computers, productivity tools, code and AI — delivered on-site or online.",
    group: "build",
    items: ["Computer & office basics", "Coding clubs for kids", "AI tools workshops", "Staff upskilling programmes"],
    outcomes: ["Small, practical classes", "Certificates of completion", "Custom curriculum for teams"],
  },
  {
    slug: "ai-integration",
    title: "AI & Future Tech",
    short: "Chatbots, data dashboards, and ML for your business.",
    intro:
      "We connect AI into the systems you already use — answering customers on WhatsApp, drafting documents, summarising data and automating repetitive work.",
    group: "build",
    items: ["WhatsApp & web chatbots", "AI assistants for your team", "Data dashboards", "Document & workflow automation"],
    outcomes: ["Answers 24/7", "Hours saved every week", "Your data stays yours"],
  },
  {
    slug: "operations",
    title: "Operations & Support",
    short: "Virtual assistants, IT helpdesk, and managed support.",
    intro:
      "Keep the lights on without hiring a full IT department. We handle admin, helpdesk tickets, devices and accounts on a simple monthly plan.",
    group: "run",
    items: ["Virtual executive assistants", "IT helpdesk", "Email & domain management", "Device setup & security"],
    outcomes: ["Fast response times", "Predictable monthly cost", "One point of contact"],
  },
  {
    slug: "business-systems",
    title: "Business Systems",
    short: "Management systems for schools, retail, transport and more.",
    intro:
      "Replace spreadsheets and paper with a system built around how your organisation actually works — fees, members, stock, fleets and more.",
    group: "run",
    items: ["School management", "SACCO & microfinance", "Retail POS & stock", "Transport & fleet tracking"],
    outcomes: ["Role-based access", "Multi-currency (USD/ZWG)", "Exports & audit trails"],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
