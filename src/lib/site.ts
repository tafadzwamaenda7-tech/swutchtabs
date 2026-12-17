export const SITE = {
  name: "Swutch Tab",
  tagline: "Web agency - Harare",
  email: "tafadzwamaenda7@gmail.com",
  phone: "+263 78 668 2894",
  phoneSecondary: "0775 139 016",
  whatsapp: "263786682894",
  whatsappSecondary: "263775139016",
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
      "From a one-page launch site to a full customer portal: web products designed to load fast on local networks, look credible, and turn visitors into real enquiries.",
    group: "build",
    items: ["Business & landing sites", "E-commerce with local payments", "Customer portals & dashboards", "Booking & ordering systems"],
    outcomes: ["Mobile-first, low-data pages", "EcoCash & Paynow checkout", "Domain, SSL & analytics at launch"],
  },
  {
    slug: "mobile-apps",
    title: "Mobile & Business Systems",
    short: "Android/iOS apps, school management, retail POS, automation.",
    intro:
      "Cross-platform apps and business systems with practical workflows, offline support, notifications and payment integrations - built around how your organisation actually works.",
    group: "build",
    items: ["Android & iOS apps", "School management", "Retail POS & stock", "Automation & workflows"],
    outcomes: ["Works on budget phones", "Offline-first where needed", "Built for local operations"],
  },
  {
    slug: "brand-design",
    title: "Brand & Design",
    short: "Logo, UI/UX, and branding that make you look credible.",
    intro:
      "A considered brand and interface makes a small business look established. Logos, colour systems, and product designs that hold together across web, social, and documents.",
    group: "build",
    items: ["Logo & identity", "UI/UX for web and mobile", "Brand guidelines", "Social media templates"],
    outcomes: ["Consistent look everywhere", "Ready-to-use asset kit", "Practical handover files"],
  },
  {
    slug: "seo",
    title: "Growth & SEO",
    short: "SEO, social media, and ads that actually deliver.",
    intro:
      "Make the business easier to find and easier to trust. Technical and local SEO, content, and campaigns focused on useful enquiries - not vanity metrics.",
    group: "build",
    items: ["Technical & local SEO", "Google Business profile setup", "Social media & campaigns", "Conversion tracking & reporting"],
    outcomes: ["Higher local visibility", "Clearer lead tracking", "Plain-language reporting"],
  },
  {
    slug: "training",
    title: "Training & Skills",
    short: "Computer basics, coding for kids, AI workshops.",
    intro:
      "Hands-on workshops that make your people confident with computers, productivity tools, code and AI - delivered on-site or online with practical exercises.",
    group: "build",
    items: ["Computer & office basics", "Coding clubs for kids", "AI tools workshops", "Staff upskilling programmes"],
    outcomes: ["Small, practical classes", "Certificates of completion", "Custom curriculum for teams"],
  },
  {
    slug: "ai-integration",
    title: "AI & Future Tech",
    short: "WhatsApp assistants, chatbots, and smart workflow automation.",
    intro:
      "Practical AI added to the tools already in use - answering common questions, capturing leads after hours, qualifying enquiries, and reducing repetitive admin, with clear handover to a person when needed.",
    group: "build",
    items: ["WhatsApp & website assistants", "Lead capture & quote intake", "FAQ & support automation", "Document & workflow automation"],
    outcomes: ["Faster replies, even after hours", "Human handover when needed", "Built around your business info"],
  },
  {
    slug: "hosting-email",
    title: "Hosting, Domain & Business Email",
    short: "Domains, hosting, SSL, DNS, and professional email set up properly.",
    intro:
      "The technical foundation behind a website and business communication: domain, hosting, SSL, DNS, deployment, and business email, set up to look professional and work reliably.",
    group: "run",
    items: ["Domain & DNS setup", "Website hosting & deployment", "SSL & security basics", "Professional business email", "Backups & migration support"],
    outcomes: ["Clear ownership & access", "Secure, working website setup", "Professional domain email", "Support when things break"],
  },
  {
    slug: "operations",
    title: "Operations & Support",
    short: "IT helpdesk, website care, and managed technical support.",
    intro:
      "Keep the lights on without hiring a full IT department. We handle website care, troubleshooting, device and account support, and day-to-day technical help on a clear, reliable basis.",
    group: "run",
    items: ["Website maintenance & updates", "IT helpdesk & troubleshooting", "Email & account support", "Device setup & security basics"],
    outcomes: ["Fast, practical response", "One point of contact", "Fewer technical disruptions"],
  },
  {
    slug: "business-systems",
    title: "Business Systems",
    short: "Management systems for schools, retail, transport and more.",
    intro:
      "Replace spreadsheets and paper with a system built around how your organisation actually works - fees, members, stock, fleets, internal workflows, dashboards and reports.",
    group: "run",
    items: ["School management systems", "SACCO & microfinance workflows", "Retail POS & stock", "Transport, fleet & internal dashboards"],
    outcomes: ["Role-based access", "Multi-currency (USD/ZWG)", "Exports & audit trails"],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export function whatsappLink(message: string, number = SITE.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
