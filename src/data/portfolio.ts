import cvAsset from "@/assets/emmanuel-okyere-cv.pdf.asset.json";
import wonderbuildDeck from "@/assets/wonderbuild-marketing-strategy.pdf.asset.json";
import wonderbuildSlide1 from "@/assets/wonderbuild-slide-1.jpg.asset.json";
import wonderbuildSlide7 from "@/assets/wonderbuild-slide-7.jpg.asset.json";
import wonderbuildSlide10 from "@/assets/wonderbuild-slide-10.jpg.asset.json";

export type Category = "Strategy" | "Social" | "Design" | "Content" | "Video";

export type Project = {
  id: string;
  title: string;
  client: string;
  year: string;
  category: Category;
  interest: string;
  summary: string;
  role: string;
  outcome: string;
  deliverables: string[];
  /** 16:9 slides shown when the project is open. */
  slides?: { src: string; alt: string }[];
  /** Link to the full document. */
  deck?: { href: string; label: string };
};

export const MARQUEE = [
  "“Make it clear, then make it move.”",
  "Digital marketing · Accra",
  "Social, search, and design",
  "Generation Ghana, 2026",
  "Graphics in Canva and Photoshop",
  "IT-literate campaigns",
  "Open for freelance briefs",
] as const;

export const INTERESTS = [
  "Marketing strategy",
  "Social management",
  "Brand graphics",
  "SEO and content",
  "Email",
  "Paid ads",
  "Short-form video",
] as const;

export const BUDGETS = [
  "Not sure yet",
  "Starter — from GHS 800",
  "Month — from GHS 2,400",
  "Launch — from GHS 4,800",
] as const;

export const PROJECTS: Project[] = [
  {
    id: "wonderbuild",
    title: "WonderBuild",
    client: "Digital marketing strategy",
    year: "2026",
    category: "Strategy",
    interest: "Marketing strategy",
    summary:
      "A 90-day digital marketing strategy for WonderBuild Interlocking Bricks. People could find the brand, but saw old posts, old photos, and no clear way to ask for a price.",
    role: "Channel audit, audience and positioning, a four-part content engine, the plan for Facebook, LinkedIn, Google Business Profile and WhatsApp, and the weekly tracker.",
    outcome:
      "A plan with a number on it: 300 valid inquiries and 10 product orders in 90 days, a one-hour reply aim in business hours, and a budget split to get there.",
    deliverables: [
      "Channel audit",
      "Audience map",
      "Content engine",
      "Channel plan",
      "Inquiry funnel",
      "90-day action plan",
      "Weekly tracker",
      "Budget split",
    ],
    slides: [
      { src: wonderbuildSlide1.url, alt: "Cover slide: WonderBuild Digital Marketing Strategy, presented by Emmanuel Okyere" },
      { src: wonderbuildSlide7.url, alt: "Slide: what Facebook, LinkedIn, Google Business Profile and WhatsApp should each do" },
      { src: wonderbuildSlide10.url, alt: "Slide: 90-day action plan in three stages, prepare, launch and improve" },
    ],
    deck: { href: wonderbuildDeck.url, label: "Open the full deck (PDF, 12 slides)" },
  },
  {
    id: "halo",
    title: "Social system",
    client: "Campaign setup",
    year: "2026",
    category: "Social",
    interest: "Social management",
    summary:
      "A monthly social system for a small brand: what to post, in what order, and how it ties back to one offer.",
    role: "Content plan, captions, and the graphic templates the posts sit in.",
    outcome:
      "The calendar, the copy, and the crops live in one place, so posting does not restart from zero every Monday.",
    deliverables: ["30-day calendar", "Caption set", "Post templates", "Story covers"],
  },
  {
    id: "glass",
    title: "Brand graphics",
    client: "Identity kit",
    year: "2026",
    category: "Design",
    interest: "Brand graphics",
    summary:
      "A compact visual kit: colors, type, and the posts and flyers a team can reuse without redesigning every piece.",
    role: "Art direction in Canva and Photoshop, plus simple rules for how the brand should look.",
    outcome: "One kit covers profile, promo, and print, instead of a new design for every request.",
    deliverables: ["Color and type", "Social templates", "Flyer", "Profile assets"],
  },
  {
    id: "pavilion",
    title: "Search notes",
    client: "Content plan",
    year: "2026",
    category: "Content",
    interest: "SEO and content",
    summary:
      "A search-led content plan: the pages worth writing, the phrases people actually use, and a first draft outline.",
    role: "Keyword grouping, page outlines, and on-page recommendations.",
    outcome: "A short list of pages to publish first, instead of a pile of topics with no order.",
    deliverables: ["Keyword groups", "Page outlines", "Title and meta drafts"],
  },
  {
    id: "signal",
    title: "Launch ads",
    client: "Paid plan",
    year: "2026",
    category: "Social",
    interest: "Paid ads",
    summary:
      "A starter paid plan for a launch week: audiences, three messages, and the creative sizes those messages need.",
    role: "Offer framing, ad copy, and a simple budget split across Meta.",
    outcome: "The first week has a structure: what to test, what to pause, and what success looks like.",
    deliverables: ["Audience notes", "Ad copy", "Creative sizes", "Test plan"],
  },
  {
    id: "fold",
    title: "Inbox sequence",
    client: "Email",
    year: "2026",
    category: "Content",
    interest: "Email",
    summary:
      "A short email sequence for a new subscriber: welcome, proof, and one clear ask.",
    role: "Sequence map, subject lines, and the body copy.",
    outcome: "Three emails with a job each, ready to load into an automation tool.",
    deliverables: ["Sequence map", "Subject lines", "Email copy"],
  },
  {
    id: "drift",
    title: "Short video",
    client: "Cutdowns",
    year: "2026",
    category: "Video",
    interest: "Short-form video",
    summary:
      "A 15-second cut and the vertical versions around it, edited for Reels, TikTok, and a feed post.",
    role: "Edit in CapCut, cover frame, and on-screen text.",
    outcome: "One idea, cut to the ratios a launch week actually uses.",
    deliverables: ["15s master", "Vertical cut", "Cover frame", "Caption"],
  },
];

export const FILTERS = ["All", "Strategy", "Social", "Design", "Content", "Video"] as const;

export type Filter = (typeof FILTERS)[number];

export const STATS = [
  { value: "KNUST", label: "Information Technology, Institute of Distance Learning" },
  { value: "2026", label: "Generation Ghana digital marketing programme" },
  { value: "2020", label: "Freelance graphic and print design since" },
] as const;

export const STEPS = [
  { n: "01", title: "Brief", copy: "The offer, the audience, and the one result this month has to move." },
  { n: "02", title: "Plan", copy: "Channels, message, and a calendar. No pile of posts without a point." },
  { n: "03", title: "Make", copy: "Copy, graphics, and cutdowns. Canva, Photoshop, and CapCut." },
  { n: "04", title: "Read", copy: "What got seen, what got clicked, and what to change next." },
] as const;

export const SERVICES = [
  {
    title: "Social marketing",
    copy: "Calendars, captions, and a point of view for Facebook, Instagram, LinkedIn, and X.",
    note: "A month you can run, not a folder of random posts.",
  },
  {
    title: "Brand graphics",
    copy: "Posts, flyers, posters, banners, and business cards in Canva, Photoshop, and Illustrator.",
    note: "For screens and for print, with artwork checked before it goes to press.",
  },
  {
    title: "SEO and content",
    copy: "Keyword groups, page outlines, and copy that matches how people search.",
    note: "What to publish first, and why.",
  },
  {
    title: "Ads and reporting",
    copy: "Starter Google and Meta plans, then a read on what to keep.",
    note: "Google Analytics and Meta Insights, in plain language.",
  },
  {
    title: "Email",
    copy: "Welcome sequences and simple automations with a single ask.",
    note: "Subject lines, body copy, and the order they send in.",
  },
  {
    title: "Short video",
    copy: "Cuts for Reels and TikTok, with cover frames and on-screen text.",
    note: "CapCut, from one idea to the ratios you need.",
  },
] as const;

export const TIERS = [
  {
    name: "Starter",
    price: "GHS 800",
    budget: "Starter — from GHS 800",
    line: "A focused piece of work. One kit, not a retainer.",
    points: ["One graphic set or email", "2 revision rounds", "Files ready to post", "About 1 week"],
    featured: false,
  },
  {
    name: "Month",
    price: "GHS 2,400",
    budget: "Month — from GHS 2,400",
    line: "The usual way in. A month of social with reporting.",
    points: ["Content calendar", "Graphics and captions", "One short video", "End-of-month report"],
    featured: true,
  },
  {
    name: "Launch",
    price: "GHS 4,800",
    budget: "Launch — from GHS 4,800",
    line: "A launch window: message, creative, and a simple ad plan.",
    points: ["Offer and message", "Social and email", "Ad copy and sizes", "About 3 weeks"],
    featured: false,
  },
] as const;

export const CONTACT = {
  email: "okyeree031@gmail.com",
  phone: "+233 59 220 6645",
  phoneHref: "tel:+233592206645",
  linkedin: "https://www.linkedin.com/in/emmanuel-okyere-/",
  linkedinLabel: "emmanuel-okyere",
  based: "Accra, Ghana. Remote-friendly.",
  cv: cvAsset.url,
} as const;
