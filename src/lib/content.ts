import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import heroStudio from "@/assets/hero-studio.png";
import heroPayments from "@/assets/hero-payments.png";
import heroArchitecture from "@/assets/hero-architecture.png";
import heroSystems from "@/assets/hero-systems.png";

export const STUDIO_ASSETS = {
  studio: heroStudio,
  payments: heroPayments,
  architecture: heroArchitecture,
  systems: heroSystems,
  editorial1: hero1,
  editorial2: hero2,
  editorial3: hero3,
} as const;

export const HERO_IMAGES = [
  heroStudio,
  heroPayments,
  heroArchitecture,
  heroSystems,
  hero1,
  hero2,
  hero3,
] as const;

export type CaseCategory = "Website" | "Web App" | "Business System";

export type CaseMetric = { value: string; label: string };

export type CaseTestimonial = { quote: string; name: string; role: string };

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  industry: string;
  year: string;
  category: CaseCategory;
  services: string[];
  summary: string;
  cover: string;
  url?: string;
  challenge: string[];
  approach: string[];
  solution: { paragraphs: string[]; features: string[] };
  results: CaseMetric[];
  testimonial: CaseTestimonial;
};

export const CASES: CaseStudy[] = [
  {
    slug: "tiendesei",
    client: "Tiendesei",
    title: "Tiendesei — website",
    industry: "Retail",
    year: "2026",
    category: "Website",
    services: ["websites"],
    summary: "Website for Tiendesei.",
    cover: "/Screenshot 2026-04-28 230423 (1).png",
    url: "https://tiendesei.co.zw/",
    challenge: [""],
    approach: [""],
    solution: { paragraphs: [""], features: [""] },
    results: [{ value: "", label: "" }],
    testimonial: { quote: "", name: "", role: "" },
  },
  {
    slug: "travelafrica",
    client: "TravelAfrica",
    title: "TravelAfrica — website",
    industry: "Travel",
    year: "2026",
    category: "Website",
    services: ["websites"],
    summary: "Website for TravelAfrica.",
    cover: "/Screenshot 2026-06-01 130838 (1).png",
    url: "https://www.travelafrica.co.zw/",
    challenge: [""],
    approach: [""],
    solution: { paragraphs: [""], features: [""] },
    results: [{ value: "", label: "" }],
    testimonial: { quote: "", name: "", role: "" },
  },
  {
    slug: "costbrands",
    client: "Costbrands",
    title: "Costbrands — website",
    industry: "Retail",
    year: "2026",
    category: "Website",
    services: ["websites"],
    summary: "Website for Costbrands.",
    cover: "/Screenshot 2026-12-15 102643.png",
    url: "https://www.costbrands.co.zw/",
    challenge: [""],
    approach: [""],
    solution: { paragraphs: [""], features: [""] },
    results: [{ value: "", label: "" }],
    testimonial: { quote: "", name: "", role: "" },
  },
  {
    slug: "adlamlogistics",
    client: "Adlam Logistics",
    title: "Adlam Logistics — website",
    industry: "Logistics",
    year: "2026",
    category: "Website",
    services: ["websites"],
    summary: "Website for Adlam Logistics.",
    cover: "/Screenshot 2026-12-15 103339.png",
    url: "https://www.adlamlogistics.co.zw/",
    challenge: [""],
    approach: [""],
    solution: { paragraphs: [""], features: [""] },
    results: [{ value: "", label: "" }],
    testimonial: { quote: "", name: "", role: "" },
  },
  {
    slug: "hipvalley",
    client: "Hipvalley",
    title: "Hipvalley — website",
    industry: "Business",
    year: "2026",
    category: "Website",
    services: ["websites"],
    summary: "Website for Hipvalley.",
    cover: "/Screenshot 2026-12-15 103800.png",
    url: "https://www.hipvalley.co.zw/",
    challenge: [""],
    approach: [""],
    solution: { paragraphs: [""], features: [""] },
    results: [{ value: "", label: "" }],
    testimonial: { quote: "", name: "", role: "" },
  },
];

export const getCase = (slug: string): CaseStudy | undefined =>
  CASES.find((item) => item.slug === slug);

export const getCaseIndex = (slug: string): number => CASES.findIndex((item) => item.slug === slug);

export type PostSection = { heading: string; paragraphs: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  cover: string;
  body: PostSection[];
};

export const POSTS: Post[] = [
  {
    slug: "what-to-prepare-before-hiring-a-web-developer",
    title: "What to prepare before hiring a web developer in Zimbabwe",
    excerpt:
      "A good website project starts before design. Here is what to gather so you get a clearer quote, faster timeline, and a better result.",
    category: "Planning",
    date: "2026-04-12",
    author: "Tafadzwa Moyo",
    readTime: "6 min read",
    cover: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "Know the job the website must do", paragraphs: ["Before you talk to a developer, write down the one main action you want visitors to take. That might be calling your business, sending a WhatsApp message, requesting a quote, booking a service, or buying a product.", "When the goal is clear, every design and content decision becomes easier. When it is vague, projects drift and costs grow."] },
      { heading: "Gather the basics", paragraphs: ["You do not need perfect copy, but you should have your business name, services, contact details, locations, logo, and a few real photos if available. If you have testimonials, price ranges you prefer not to publish, or common customer questions, those help too.", "A developer can help shape the message, but the project moves faster when the core facts are ready."] },
      { heading: "Bring examples, not just opinions", paragraphs: ["If there are websites you like, save them and note what you like about them: the layout, the colours, the simplicity, or the way they explain services. This gives your developer a useful direction without forcing a copy.", "The best brief is simple: who you serve, what you offer, what makes you different, and what a successful website would do for your business."] }
    ]
  },
  {
    slug: "why-your-business-needs-more-than-a-facebook-page",
    title: "Why your business needs more than a Facebook page",
    excerpt:
      "Social media is useful, but it is rented space. A website gives your business credibility, control, and a place customers can trust.",
    category: "Web Strategy",
    date: "2026-04-05",
    author: "Tanatswa Dube",
    readTime: "5 min read",
    cover: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "Social media is where people discover you", paragraphs: ["A Facebook or Instagram page can be great for visibility. It helps people find you, see recent work, and message quickly. For many Zimbabwean businesses, social media is the first point of contact.", "But social platforms change rules, layouts, and reach. You do not control how your business appears, and important information can get buried under posts."] },
      { heading: "A website is where people decide", paragraphs: ["When someone is serious, they usually look for a proper website. They want to understand your services, see proof, check contact details, and feel confident that the business is real.", "A website gives you one clear place to explain what you do, show your work, and guide visitors to call, WhatsApp, or request a quote."] },
      { heading: "Use both, with the right roles", paragraphs: ["The best setup is not social media or a website. It is both. Use social media for attention and conversation, and use your website for trust, structure, and conversions.", "Think of your website as your digital office. It works even when you are not posting."] }
    ]
  },
  {
    slug: "whatsapp-website-how-customers-should-reach-you",
    title: "WhatsApp, website, or both: how customers should reach you",
    excerpt:
      "Customers want quick answers, but your business also needs structure. Here is how to make WhatsApp and your website work together.",
    category: "Sales",
    date: "2026-03-28",
    author: "Kudakwashe Banda",
    readTime: "5 min read",
    cover: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "WhatsApp is familiar and fast", paragraphs: ["In Zimbabwe, WhatsApp is often the easiest way for a customer to start a conversation. It feels personal, quick, and low effort. That makes it powerful for enquiries.", "The problem is that WhatsApp alone can leave customers asking the same basic questions: What do you do? Where are you? How much does it cost? Do you have proof?"] },
      { heading: "Your website should do the explaining", paragraphs: ["A website can answer common questions before the chat starts. It can show your services, past work, process, and contact options. That means the people who message you are better informed and more serious.", "When a website hands over to WhatsApp with a prefilled message, you get the speed of chat and the context of a proper enquiry."] },
      { heading: "Make the next step obvious", paragraphs: ["Every page should make it easy to take action. Use clear buttons, visible contact details, and a simple form for people who prefer email.", "The goal is not more channels. It is less friction."] }
    ]
  },
  {
    slug: "what-a-good-small-business-website-must-include",
    title: "What a good small business website must include",
    excerpt:
      "A beautiful homepage is not enough. These are the pages and details that help a website earn trust and generate enquiries.",
    category: "Web Strategy",
    date: "2026-03-22",
    author: "Tafadzwa Moyo",
    readTime: "6 min read",
    cover: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "Clarity comes first", paragraphs: ["Within a few seconds, a visitor should know what you do, who you serve, and where you operate. A strong headline, simple service summary, and clear contact action do more than fancy effects.", "If people have to guess, they leave."] },
      { heading: "Proof builds confidence", paragraphs: ["Trust comes from evidence. Show real work, testimonials, business details, photos, and a clear process. Even a small portfolio or a few honest case studies can make a big difference.", "A good website reduces doubt before the first conversation."] },
      { heading: "Make it easy to contact you", paragraphs: ["Your phone number, WhatsApp, email, and location should be easy to find. Contact forms should be short and useful. If you serve Harare or specific areas, say so clearly.", "The best websites feel helpful, not complicated."] }
    ]
  },
  {
    slug: "what-happens-after-your-website-launches",
    title: "What happens after your website launches",
    excerpt:
      "Launching a website is the start, not the finish. Good maintenance keeps your site secure, fast, and useful as your business grows.",
    category: "Support",
    date: "2026-03-20",
    author: "Rumbidzai Ncube",
    readTime: "6 min read",
    cover: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "A website is a living business tool", paragraphs: ["After launch, your business will change. You may add services, update prices, run promotions, or need new pages. A website should be easy to update so it stays accurate.", "An outdated website can quietly damage trust. Customers notice old phone numbers, broken forms, and missing information."] },
      { heading: "Maintenance protects the basics", paragraphs: ["Behind the scenes, websites need updates, backups, uptime checks, and security care. If your site collects enquiries or payments, this matters even more.", "Regular checks also catch small issues before they become expensive problems, like a contact form that stopped sending messages."] },
      { heading: "Use real data to improve", paragraphs: ["After launch, analytics show how people actually use the site. You can see which pages get attention, where visitors drop off, and what leads to enquiries.", "That turns your website from a one-time project into a tool that keeps improving."] }
    ]
  },
  {
    slug: "how-to-accept-payments-online-in-zimbabwe",
    title: "How to accept payments online in Zimbabwe: what business owners should know",
    excerpt:
      "From EcoCash to card payments, online checkout should match how your customers already pay. Here is the practical view.",
    category: "Payments",
    date: "2026-03-14",
    author: "Kudakwashe Banda",
    readTime: "6 min read",
    cover: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "Start with your customer", paragraphs: ["The right payment setup depends on who is paying you. Some customers prefer EcoCash, some want bank or card options, and some need a simple proof-of-payment flow.", "The best checkout is the one your customers trust and can complete without confusion."] },
      { heading: "Make the process clear", paragraphs: ["People abandon payments when the steps feel uncertain. Show the amount clearly, confirm what happens after payment, and send a receipt or confirmation message.", "If a payment fails, the customer should know what happened and what to do next."] },
      { heading: "Plan for records", paragraphs: ["Payments are not just about collection. You also need records for reconciliation, support, and accounting. Every transaction should be traceable to an order, invoice, or customer.", "A good payment flow saves time long after the money arrives."] }
    ]
  },
  {
    slug: "machine-learning-where-to-start-zimbabwe",
    title: "Where machine learning actually pays off for a Zimbabwean business",
    excerpt:
      "Machine learning is not just for tech giants. These are the three problems where it earns its keep for local businesses - and the ones where it does not.",
    category: "Machine Learning",
    date: "2026-03-10",
    author: "Kudakwashe Banda",
    readTime: "7 min read",
    cover: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "Start with a decision, not a dataset", paragraphs: ["The businesses that get value from machine learning start with a decision they make every week and get wrong often - how much stock to order, which customers to chase, which loans are about to go bad. The model exists to make that one decision better.", "If you cannot name the decision, you are not ready for a model. Buy a dashboard first and learn what you actually need to see."] },
      { heading: "Forecasting is the easiest win", paragraphs: ["Demand forecasting is the most reliable starting point in Zimbabwe. Sales, rainfall and price history are usually captured somewhere already, and even a modest model beats ordering on gut feel during planting or festive seasons.", "The measure of success is simple: fewer stock-outs and less cash stuck in slow-moving lines. If a forecast cannot move one of those numbers, it is a science project, not a tool."] },
      { heading: "Keep a human in the loop", paragraphs: ["A good model states its confidence and hands the uncertain cases to a person. Buyers and loan officers know things the data does not - a supplier's reliability, a customer's character - and the system should make room for that judgement, not replace it.", "Build for explainability from day one. A number a manager cannot interrogate is a number they will not trust."] }
    ]
  },
  {
    slug: "digital-marketing-budget-that-works",
    title: "Running a digital marketing budget that actually works in Zimbabwe",
    excerpt:
      "Most small businesses burn their ad budget on boosted posts they cannot measure. Here is how to spend on campaigns that turn into enquiries and sales.",
    category: "Marketing",
    date: "2026-03-03",
    author: "Tanatswa Dube",
    readTime: "6 min read",
    cover: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "Track the sale, not the likes", paragraphs: ["A boosted post that reaches ten thousand people is worth nothing if you cannot tell whether any of them walked in. Before you spend, put tracking in place: a landing page per offer, a WhatsApp link with a source tag, and a simple sheet linking enquiries to spend.", "Once a dollar can be traced to an enquiry, decisions get easy. Until then, you are guessing with real money."] },
      { heading: "Split the budget three ways", paragraphs: ["A workable split is roughly half to proven paid channels, a quarter to content and social that builds the brand, and a quarter to tests - a new offer, a new audience, a new landing page.", "The test quarter is where next quarter's winning campaign comes from. Without it, your spend slowly goes stale."] },
      { heading: "Kill losing ads fast", paragraphs: ["Review performance weekly. Pause anything above your target cost per lead and move that budget to what is working. Small businesses rarely lose to better competitors - they lose by leaving money in ads that have stopped performing.", "Keep a short, honest report: what you spent, what it brought, and what changes next month."] }
    ]
  },
  {
    slug: "local-seo-getting-found-harare",
    title: "Local SEO: getting found when customers search near you",
    excerpt:
      "When someone searches for what you sell in your city, you want to appear first. Local SEO is the discipline that makes that happen.",
    category: "SEO",
    date: "2026-02-24",
    author: "Tanatswa Dube",
    readTime: "5 min read",
    cover: "https://images.unsplash.com/photo-1674027392842-29f8354e236c?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "Your Google Business profile is the front door", paragraphs: ["For most local businesses, the Google Business profile does more heavy lifting than the website. Keep your name, address, hours and phone number exactly consistent everywhere, add real photos, and collect reviews from happy customers on a routine.", "Reviews move rankings and win the click. Ask at the moment of a good experience, and reply to every one - good or bad."] },
      { heading: "Write for the way people actually search", paragraphs: ["People search in phrases, not keywords: the service, the place, sometimes the problem. Build a clear page for each service and each area you serve, answering the questions a customer would ask.", "One strong page about what you do, where you do it and how to reach you will beat a dozen thin pages every time."] },
      { heading: "Speed is a ranking factor you can feel", paragraphs: ["Google rewards sites that load quickly on mobile, and your visitors certainly do. Compress images, cut unnecessary scripts and test on a real phone over a slow connection.", "Local SEO is not a trick. It is consistency, clear pages and speed - the same things that make a site good for the people who land on it."] }
    ]
  },
  {
    slug: "low-data-websites-zimbabwe",
    title: "Why your Zimbabwean business needs a low-data website",
    excerpt:
      "Most of your visitors are on mobile bundles, not fibre. Here is how to build a site that loads fast without looking cheap.",
    category: "Performance",
    date: "2026-02-18",
    author: "Tafadzwa Moyo",
    readTime: "6 min read",
    cover: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "The bundle is the browser", paragraphs: ["In Zimbabwe, the gating factor for a website is rarely the phone - it is the data bundle the visitor is protecting. A homepage that quietly pulls three megabytes of uncompressed hero images can feel expensive to open, and people notice.", "Designing for that reality is not about stripping the site down to plain text. It is about being deliberate: choosing what loads first, what waits, and what never needs to load at all."] },
      { heading: "Start with the first paint", paragraphs: ["The number that matters is how quickly something meaningful appears on screen. Compress and size your hero image, serve it in a modern format, and let everything below the fold lazy-load as the visitor scrolls.", "Fonts deserve the same scrutiny. Two weights of two families, subset and preloaded, will look refined while costing a fraction of a full web-font bundle."] },
      { heading: "Measure on a real phone", paragraphs: ["Test on the phones your customers actually carry, on the networks they actually use. Throttle the connection and watch the first meaningful paint, not a number from a lab tool on fast wi-fi.", "Once you can see what the visitor experiences, the fixes tend to be obvious - and usually smaller than you feared."] }
    ]
  },
  {
    slug: "when-a-spreadsheet-is-not-enough",
    title: "When a spreadsheet is no longer enough for your business",
    excerpt:
      "Spreadsheets are useful until they become the system. Here are the signs your business needs a proper workflow or app.",
    category: "Business Systems",
    date: "2026-02-10",
    author: "Rumbidzai Ncube",
    readTime: "6 min read",
    cover: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "The warning signs", paragraphs: ["If your team is copying the same data into multiple files, losing track of the latest version, or relying on one person who understands the spreadsheet, the system is fragile.", "Spreadsheets are great tools, but they are not always good business systems."] },
      { heading: "What a proper system gives you", paragraphs: ["A simple business system can add roles, approvals, records, notifications, reports, and a clear audit trail. It makes work easier to repeat and easier to hand over.", "The goal is not complexity. It is control and visibility."] },
      { heading: "Start small", paragraphs: ["You do not need to automate everything at once. Start with the process that causes the most pain: orders, bookings, stock, school fees, or customer follow-ups.", "A focused system that solves one real problem is better than a big system nobody uses."] }
    ]
  },
  {
    slug: "ai-in-a-small-business",
    title: "Three practical places to start with AI in a small business",
    excerpt:
      "Skip the hype. These three uses pay for themselves in a month for most Zimbabwean SMEs.",
    category: "AI & Data",
    date: "2026-01-08",
    author: "Tanatswa Dube",
    readTime: "7 min read",
    cover: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "Answer the questions you answer all day", paragraphs: ["Most small businesses field the same handful of questions - prices, opening hours, availability. A well-scoped assistant on WhatsApp or your website can handle those around the clock and hand anything unusual to a person.", "The trick is to keep it narrow. An assistant that knows your exact policies and prices is more useful than a general one that guesses."] },
      { heading: "Turn documents into records", paragraphs: ["Invoices, delivery notes and handwritten forms pile up. Modern tools can read them and turn them into structured data your team can actually search, without re-typing every line.", "Start with one document type you handle often, prove it is accurate, then expand."] },
      { heading: "See your numbers without a report", paragraphs: ["A simple dashboard that refreshes daily does more for decision-making than a monthly PDF nobody reads. Sales, stock and cash in one view, updated automatically.", "The goal is not complexity - it is cutting the delay between something happening and you knowing about it."] }
    ]
  },
  {
    slug: "school-fees-system-load-shedding",
    title: "Building a school fees system that survives load-shedding",
    excerpt:
      "Offline-tolerant design is not a nice-to-have for Zimbabwean schools. Here is how we build for power cuts.",
    category: "Engineering",
    date: "2025-12-11",
    author: "Rumbidzai Ncube",
    readTime: "8 min read",
    cover: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1600&q=80",
    body: [
      { heading: "Assume the power will go", paragraphs: ["A school fees system that only works when the electricity is on is a system that fails during the exact weeks it matters most: the start and end of term, when payments spike.", "We design every staff-facing form to save locally first. The entry is safe on the device the instant it is made, whether or not the server can be reached."] },
      { heading: "Sync quietly and never double-count", paragraphs: ["When the connection returns, queued entries push to the server. Each entry carries a unique reference so a payment is recorded exactly once, even if a sync is interrupted and retried.", "Staff never see the complexity - they just see their work reappear, already reconciled."] },
      { heading: "Print and prove", paragraphs: ["Receipts still matter. The system prints a receipt at the moment of payment, so a parent leaves with proof regardless of what happens to the network afterwards.", "Between the local save, the unique reference and the printed receipt, there are three independent records of every payment - which is what lets a bursar trust the system."] }
    ]
  }
];

export const getPost = (slug: string): Post | undefined => POSTS.find((item) => item.slug === slug);

export const POST_CATEGORIES: string[] = Array.from(new Set(POSTS.map((post) => post.category)));

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export type PricingPlan = {
  slug: string;
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  bestFor: string;
  features: string[];
  highlighted?: boolean;
};

export const PRICING: PricingPlan[] = [
  {
    slug: "launch",
    name: "Launch",
    price: "US$450",
    cadence: "one-off",
    blurb: "A sharp marketing site that gets you online and taking enquiries fast.",
    bestFor: "New businesses and single-service brands",
    features: [
      "Up to 5 pages, custom design",
      "Mobile-first, low-data build",
      "Contact form with WhatsApp hand-off",
      "Basic on-page SEO",
      "One revision round",
      "Launch in 1–2 weeks",
    ],
  },
  {
    slug: "grow",
    name: "Grow",
    price: "US$1,800",
    cadence: "one-off",
    blurb: "A full marketing site or booking flow with local payments and analytics.",
    bestFor: "Established businesses ready to convert",
    highlighted: true,
    features: [
      "Up to 12 pages or a booking flow",
      "EcoCash & Paynow checkout",
      "Content editing for your team",
      "Technical SEO & analytics",
      "Three revision rounds",
      "30 days of post-launch support",
    ],
  },
  {
    slug: "scale",
    name: "Scale",
    price: "Custom",
    cadence: "project",
    blurb: "A custom web app or business system built around how you actually work.",
    bestFor: "Teams replacing spreadsheets and paper",
    features: [
      "Discovery workshops & scoping",
      "Custom web app or management system",
      "Role-based access & audit trails",
      "Multi-currency USD / ZWG ledgers",
      "Data migration from spreadsheets",
      "Training & documentation",
    ],
  },
];

export type CarePlan = {
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
};

export const CARE_PLANS: CarePlan[] = [
  {
    name: "Care Lite",
    price: "US$60",
    cadence: "per month",
    blurb: "Hosting, backups and small content edits.",
    features: [
      "Managed hosting & SSL",
      "Weekly backups",
      "2 hours of edits",
      "Email support, next business day",
    ],
  },
  {
    name: "Care Plus",
    price: "US$180",
    cadence: "per month",
    blurb: "Everything in Lite, plus priority help and monitoring.",
    features: [
      "Everything in Care Lite",
      "Uptime & performance monitoring",
      "6 hours of changes",
      "Same-day email & WhatsApp support",
    ],
  },
  {
    name: "Care Pro",
    price: "US$420",
    cadence: "per month",
    blurb: "A monthly engineering retainer for growing systems.",
    features: [
      "Everything in Care Plus",
      "A scheduled development block",
      "Quarterly improvements plan",
      "Named engineer on call",
    ],
  },
];

export type ComparisonRow = {
  label: string;
  values: [string, string, string];
};

export const COMPARISON: ComparisonRow[] = [
  { label: "Custom design", values: ["Yes", "Yes", "Yes"] },
  { label: "Pages / scope", values: ["Up to 5", "Up to 12", "Unlimited"] },
  { label: "EcoCash & Paynow checkout", values: ["—", "Yes", "Yes"] },
  { label: "Content editing", values: ["—", "Yes", "Yes"] },
  { label: "Role-based accounts", values: ["—", "—", "Yes"] },
  { label: "Multi-currency ledgers", values: ["—", "—", "Yes"] },
  { label: "Analytics & SEO", values: ["Basic", "Full", "Full"] },
  { label: "Post-launch support", values: ["14 days", "30 days", "Retainer"] },
  { label: "Typical timeline", values: ["1–2 weeks", "2–4 weeks", "4–10 weeks"] },
];

export type Milestone = { year: string; title: string; copy: string };

export const MILESTONES: Milestone[] = [
  {
    year: "2025",
    title: "Swutch Tab opens in Harare",
    copy: "Founded around a simple belief: local businesses should not settle for second-best technology.",
  },
  {
    year: "2025",
    title: "First school system shipped",
    copy: "Brightpath Academy goes live with a multi-currency fees ledger built to survive load-shedding.",
  },
  {
    year: "2026",
    title: "Payments practice matures",
    copy: "EcoCash and Paynow integrations become standard across our website and app builds.",
  },
  {
    year: "2026",
    title: "Training programme launched",
    copy: "We formalise workshops for teams, adults and kids, closing the gap between build and use.",
  },
  {
    year: "2026",
    title: "Machine learning goes live",
    copy: "Forecasting and scoring models move out of experiments and into client systems, alongside AI integrations wired into everyday tools.",
  },
  {
    year: "2026",
    title: "Full build-to-run offering",
    copy: "Operations, support and business systems round out the studio into a true long-term partner.",
  },
];

export type ProcessPhase = {
  n: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
};

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    n: "01",
    title: "Discovery",
    duration: "Week 1",
    summary: "We learn your goals, customers and what a win actually looks like.",
    deliverables: ["Kick-off workshop", "Requirements summary", "Success measures"],
  },
  {
    n: "02",
    title: "Proposal",
    duration: "Week 1–2",
    summary: "A fixed-scope plan with deliverables, timeline and milestones.",
    deliverables: ["Fixed-scope proposal", "Timeline & milestones", "Budget & payment plan"],
  },
  {
    n: "03",
    title: "Design",
    duration: "Week 2–3",
    summary: "Early wireframes and mockups, refined over two revision rounds.",
    deliverables: ["Wireframes", "Visual design", "Two revision rounds"],
  },
  {
    n: "04",
    title: "Build",
    duration: "Week 3–6",
    summary: "Short sprints with a live preview link from the very first week.",
    deliverables: ["Live preview link", "Weekly progress notes", "Test build on real devices"],
  },
  {
    n: "05",
    title: "Launch",
    duration: "Go-live week",
    summary: "Hosting, domain, SSL, analytics and full testing before we go live.",
    deliverables: ["Hosting & SSL setup", "Domain & email", "Pre-launch testing checklist"],
  },
  {
    n: "06",
    title: "Support",
    duration: "Ongoing",
    summary: "A walkthrough video, documentation and ongoing care after launch.",
    deliverables: ["Recorded walkthrough", "Written documentation", "Monthly care plan"],
  },
];

