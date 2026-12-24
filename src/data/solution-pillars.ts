export interface SolutionPillar {
  slug:
    | "custom-business-systems"
    | "workflow-automation"
    | "system-integration"
    | "saas-development";
  code: string;
  label: string;
  title: string;
  headline: string;
  summary: string;
  problemTitle: string;
  problemBody: string;
  painPoints: string[];
  approachSummary: string;
  architectureSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  deliverables: string[];
  useCases: string[];
  capabilities: {
    title: string;
    detail: string;
  }[];
  relatedSystemSlugs: string[];
  ctaService: string;
  iconKey: "layers" | "zap" | "git-merge" | "cpu";
}

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    slug: "custom-business-systems",
    code: "SOL-01",
    label: "Core Engineering",
    title: "Custom Business Systems",
    headline: "Internal software engineered around how your business actually operates.",
    summary:
      "Replace fragile spreadsheets and rigid off-the-shelf software with tailored CRM, HRMS, operations portals, task systems, and management platforms designed around your team's real workflows.",
    problemTitle: "When generic software stops fitting your operations",
    problemBody:
      "Growing businesses outgrow spreadsheets long before they need bloated enterprise suites. Teams end up adapting their workflow to rigid templates—or running critical processes across disconnected files.",
    painPoints: [
      "Customer, HR, and operational records split across separate trackers",
      "Workarounds required because off-the-shelf tools miss key approval steps",
      "Weak role-based access controls over sensitive business records",
      "Manual consolidation needed just to prepare weekly leadership updates",
    ],
    approachSummary:
      "StackDrove maps your processes, roles, and data structures first—then engineers modular, role-scoped business applications that connect people, records, and reporting cleanly.",
    architectureSteps: [
      {
        step: "01",
        title: "Process & Role Discovery",
        detail: "Map real operational stages, user roles, ownership rules, and exceptions.",
      },
      {
        step: "02",
        title: "Data Model & Blueprint",
        detail: "Design clean relational schemas, validation rules, and access boundaries.",
      },
      {
        step: "03",
        title: "Application Engineering",
        detail: "Build responsive web portals, forms, queues, and management dashboards.",
      },
      {
        step: "04",
        title: "Rollout & Enablement",
        detail: "Test edge cases, publish concise SOPs, and onboard teams systematically.",
      },
    ],
    deliverables: [
      "Tailored CRM & sales pipeline platforms",
      "HRMS & employee self-service portals",
      "Task, delegation & accountability systems",
      "Role-based access controls & audit trails",
      "Centralized MIS & KPI reporting views",
      "Technical documentation & operating SOPs",
    ],
    useCases: [
      "Consolidating multiple lead-tracking sheets into one controlled CRM",
      "Centralizing attendance, leave approvals, documents, and asset logs",
      "Replacing verbal task delegation with tracked ownership and deadlines",
      "Building unified back-office portals tailored to service operations",
    ],
    capabilities: [
      {
        title: "Role-Based Security",
        detail: "Scoped permissions per department, manager, executive, and admin.",
      },
      {
        title: "Clean Data Integrity",
        detail: "Structured validation rules prevent duplicate and incomplete entries.",
      },
      {
        title: "Modular Expansion",
        detail: "Start with one operational bottleneck and add modules over time.",
      },
    ],
    relatedSystemSlugs: ["crm", "hrms", "task-management", "mis-dashboard"],
    ctaService: "Business Systems Engineering",
    iconKey: "layers",
  },
  {
    slug: "workflow-automation",
    code: "SOL-02",
    label: "Process Automation",
    title: "Workflow Automation",
    headline: "Automate repetitive execution without automating broken habits.",
    summary:
      "Turn manual handoffs, approval loops, follow-up chasing, and routine messaging into deterministic automated pipelines powered by clear business rules and audit logs.",
    problemTitle: "The hidden tax of repetitive manual coordination",
    problemBody:
      "Teams lose hours every week copying rows between sheets, sending reminder messages, chasing inbox approvals, and tracking overdue invoices manually—slowing growth and creating avoidable human error.",
    painPoints: [
      "Leads and pending invoices missed due to manual follow-up tracking",
      "Approvals stuck inside email threads and informal chat messages",
      "Staff re-entering the same data across multiple trackers daily",
      "No reliable log showing what triggered, who approved, or what failed",
    ],
    approachSummary:
      "We simplify the workflow first to remove redundant steps, then engineer rule-based automation covering triggers, conditional routing, Email/WhatsApp notifications, and exception handling.",
    architectureSteps: [
      {
        step: "01",
        title: "Bottleneck Mapping",
        detail: "Identify repetitive tasks, unnecessary handoffs, and delay points.",
      },
      {
        step: "02",
        title: "Rule & Logic Design",
        detail: "Define clear triggers, branching conditions, approvals, and stop rules.",
      },
      {
        step: "03",
        title: "Automation Pipeline",
        detail: "Build automated task creation, Email & WhatsApp Cloud API alerts.",
      },
      {
        step: "04",
        title: "Audit & Monitoring",
        detail: "Log execution history, surface exceptions, and refine over time.",
      },
    ],
    deliverables: [
      "Trigger-based operational automation workflows",
      "Multi-level approval & escalation routing",
      "Automated Email & WhatsApp Cloud API notifications",
      "Scheduled invoice & follow-up reminder engines",
      "Status-driven cross-team task handoffs",
      "Execution audit trails & error handling",
    ],
    useCases: [
      "Automated invoice due-date monitoring and payment reminder cadence",
      "Instant lead routing, tagging, and follow-up task creation on intake",
      "Leave, expense, and operational approval workflows with escalations",
      "Scheduled management summary digests delivered automatically",
    ],
    capabilities: [
      {
        title: "Deterministic Rules",
        detail: "Predictable conditional execution with clear stop and retry logic.",
      },
      {
        title: "Official Messaging APIs",
        detail: "Template-driven WhatsApp Cloud API and structured email delivery.",
      },
      {
        title: "Full Traceability",
        detail: "Every trigger, approval decision, and delivery status is logged.",
      },
    ],
    relatedSystemSlugs: [
      "workflow-automation",
      "invoice-automation",
      "customer-communication",
    ],
    ctaService: "Workflow Automation",
    iconKey: "zap",
  },
  {
    slug: "system-integration",
    code: "SOL-03",
    label: "Connected Infrastructure",
    title: "System Integration",
    headline: "Connect disconnected tools into one reliable flow of business data.",
    summary:
      "Bridge websites, forms, CRMs, spreadsheets, email, WhatsApp Cloud API, databases, and reporting layers using secure server-side APIs and structured webhooks.",
    problemTitle: "Data trapped in silos creates conflicting versions of truth",
    problemBody:
      "Even capable tools break down when they cannot talk to each other. Marketing captures leads in one place, sales follows up in another, finance bills in a third—and nobody sees the full picture.",
    painPoints: [
      "Manual CSV exports and copy-paste bridging between systems",
      "Website inquiries arriving in inboxes instead of operational queues",
      "Duplicate or out-of-sync customer and invoice records",
      "Delayed reporting because inputs must be merged manually",
    ],
    approachSummary:
      "StackDrove engineers clean server-side integration bridges with validation, rate limiting, secret isolation, and structured data mapping—so information moves automatically and securely.",
    architectureSteps: [
      {
        step: "01",
        title: "System Landscape Audit",
        detail: "Inventory existing tools, data owners, APIs, and manual bridges.",
      },
      {
        step: "02",
        title: "Canonical Schema Mapping",
        detail: "Standardize field names, identifiers, and validation rules across tools.",
      },
      {
        step: "03",
        title: "API & Webhook Bridge",
        detail: "Implement secure server-side syncs, retries, and credential protection.",
      },
      {
        step: "04",
        title: "Validation & Handoff",
        detail: "Test payload edge cases, log sync outcomes, and monitor reliability.",
      },
    ],
    deliverables: [
      "REST API & webhook integration pipelines",
      "Website form → CRM / Google Sheets live syncs",
      "WhatsApp Cloud API & Email (SMTP/Resend) wiring",
      "Canonical data schema mapping & validation",
      "Automated CSV / spreadsheet ingestion flows",
      "Server-side secret isolation & rate limiting",
    ],
    useCases: [
      "Connecting website inquiries & discovery calls directly to Google Sheets / CRM",
      "Syncing billing registers with automated communication workflows",
      "Consolidating operational datasets into unified MIS dashboards",
      "Replacing fragile manual exports with reliable scheduled pipelines",
    ],
    capabilities: [
      {
        title: "Security First",
        detail: "All keys, webhooks, and tokens stay server-side—never in browser bundles.",
      },
      {
        title: "Schema Discipline",
        detail: "Validated payloads prevent corrupt or duplicate records downstream.",
      },
      {
        title: "Resilient Pipelines",
        detail: "Timeouts, clear error codes, and safe fallback logging protect data.",
      },
    ],
    relatedSystemSlugs: [
      "workflow-automation",
      "customer-communication",
      "dme",
      "mis-dashboard",
    ],
    ctaService: "System Integration",
    iconKey: "git-merge",
  },
  {
    slug: "saas-development",
    code: "SOL-04",
    label: "Product Engineering",
    title: "SaaS Development",
    headline: "From operational blueprint to scalable multi-user web platform.",
    summary:
      "Design and engineer structured web applications, client portals, and productized SaaS platforms built with clean TypeScript architecture, role-based access, and maintainable foundations.",
    problemTitle: "Turning a proven workflow into a dependable web product",
    problemBody:
      "Whether packaging an internal operational tool for external clients or building a new B2B web product, rushed prototypes often collapse under permission complexity, inconsistent UI, and brittle data models.",
    painPoints: [
      "Unstructured architectures that slow down every new feature",
      "Confusing permissions across workspaces, teams, and client roles",
      "Disconnected frontend UI, validation logic, and backend APIs",
      "Difficulty moving safely from prototype to production-ready deployment",
    ],
    approachSummary:
      "Using modern Next.js, React, TypeScript, Tailwind CSS, and PostgreSQL/Supabase architectures, StackDrove builds clean, modular, responsive web products ready for real-world operation and iteration.",
    architectureSteps: [
      {
        step: "01",
        title: "Product Scope & Flows",
        detail: "Define user journeys, core modules, tenant/role boundaries, and MVP scope.",
      },
      {
        step: "02",
        title: "System Architecture",
        detail: "Plan clean database schemas, server APIs, auth boundaries, and UI system.",
      },
      {
        step: "03",
        title: "Full-Stack Build",
        detail: "Develop reusable components, validated forms, dashboards, and integrations.",
      },
      {
        step: "04",
        title: "QA & Launch Readiness",
        detail: "Verify security, responsiveness, SEO, performance, and deployment setup.",
      },
    ],
    deliverables: [
      "Modern Next.js + TypeScript web applications",
      "Structured PostgreSQL / Supabase data models",
      "Role-based user portals & admin dashboards",
      "Reusable design systems & responsive UI components",
      "Server-side API routes, validation & integrations",
      "Production deployment & maintainable codebase handoff",
    ],
    useCases: [
      "Building client-facing service portals and self-service workspaces",
      "Productizing repeatable business systems into configurable SaaS tools",
      "Launching focused operational MVPs without bloated agency overhead",
      "Modernizing legacy spreadsheet-based products into fast web platforms",
    ],
    capabilities: [
      {
        title: "Clean Architecture",
        detail: "Modular TypeScript codebases designed to stay easy to extend.",
      },
      {
        title: "Production Discipline",
        detail: "Server-side validation, env separation, error states, and responsive UX.",
      },
      {
        title: "Product-Minded Design",
        detail: "Interfaces engineered around daily usability and operational clarity.",
      },
    ],
    relatedSystemSlugs: ["crm", "hrms", "dme", "mis-dashboard"],
    ctaService: "SaaS Development",
    iconKey: "cpu",
  },
];

export function getSolutionPillarBySlug(
  slug: string
): SolutionPillar | undefined {
  return SOLUTION_PILLARS.find((p) => p.slug === slug);
}
