const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "")
).replace(/\/+$/, "");

export const SITE_CONFIG = {
  company: "StackDrove",
  founder: "Karan Singh",
  founderTitle: "Founder, StackDrove",
  founderPositioning:
    "Business Systems Engineering | IT Operations | Workflow Automation | Operational Intelligence",
  location: "New Delhi, India",
  websiteUrl: resolvedSiteUrl || "http://localhost:3000",
  email: "stackdrove@gmail.com",
  tagline: "Build. Automate. Scale.",
  brandStatement: "Smarter Systems. Stronger Business.",
  category: "Business Systems Engineering & Operations Automation",
  primaryMarket: "Growing businesses and SMEs",
  primaryCtaLabel: "Discuss Your System",
  shortCtaLabel: "Discuss Your System",
  primaryPositioning:
    "StackDrove is a Business Systems Engineering and Operations Automation company that helps businesses eliminate operational inefficiencies, automate repetitive processes, improve management visibility, and build scalable business infrastructure.",
  extendedDescription:
    "StackDrove works at the intersection of business operations, technology, workflow automation, and operational intelligence. We help businesses move away from disconnected spreadsheets, manual processes, fragmented communication, and inefficient workflows by engineering structured business systems.",
  coreDifferentiator:
    "We don't automate broken processes. We improve the process first, then engineer the right system around it.",
} as const;

/**
 * Clean consultancy + SaaS navigation (exactly as specified).
 * Detailed sub-features (like DME, individual systems, contact form)
 * live inside Solutions, the homepage hub, CTA triggers, and footer.
 */
export const PRIMARY_NAV_ITEMS = [
  { label: "Solutions", href: "/solutions" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "How It Works", href: "/how-we-work" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
] as const;

export const SECONDARY_NAV_ITEMS = [
  { label: "DME (Data Mgmt)", href: "/dme" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const ALL_FOOTER_LINKS = {
  company: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "How It Works", href: "/how-we-work" },
    { label: "Industries", href: "/industries" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Insights", href: "/insights" },
  ],
  solutions: [
    { label: "Solutions Hub", href: "/solutions" },
    { label: "Custom Business Systems", href: "/solutions/custom-business-systems" },
    { label: "Workflow Automation", href: "/solutions/workflow-automation" },
    { label: "System Integration", href: "/solutions/system-integration" },
    { label: "SaaS Development", href: "/solutions/saas-development" },
    { label: "12-System Portfolio", href: "/systems" },
    { label: "Data Management (DME)", href: "/dme" },
  ],
  connect: [
    { label: "Contact & Inquiry", href: "/contact" },
    { label: "How It Works", href: "/how-we-work" },
    { label: "Privacy & Cookies", href: "/privacy" },
  ],
} as const;

export const SYSTEM_STATUS_META = {
  implemented: {
    label: "Implemented",
    shortLabel: "Implemented",
    description:
      "Core capability or automation genuinely engineered and demonstrated by StackDrove.",
    badgeClass:
      "bg-[#242B27] text-[#C9EF36] border border-[#242B27]",
    lightBadgeClass:
      "bg-[#263F35] text-[#C9EF36] border border-[#C9EF36]/35",
  },
  in_development: {
    label: "In Development",
    shortLabel: "In Development",
    description:
      "Backed by system development experience; actively being refined and expanded.",
    badgeClass:
      "bg-[#242B27]/10 text-[#242B27] border border-[#242B27]/25",
    lightBadgeClass:
      "bg-white/12 text-[#E9F0E9] border border-white/25",
  },
  solution_concept: {
    label: "Solution Concept",
    shortLabel: "Solution Concept",
    description:
      "Solution architecture category that StackDrove can design and engineer custom to client requirements.",
    badgeClass:
      "bg-[#E9F0E9] text-[#4E5A53] border border-[#242B27]/14",
    lightBadgeClass:
      "bg-transparent text-[#9AA69F] border border-white/20",
  },
} as const;

export type SystemStatus = keyof typeof SYSTEM_STATUS_META;
