export const OPERATIONAL_PROBLEMS = [
  {
    number: "01",
    title: "Disconnected spreadsheets and business data",
    description:
      "Critical customer, employee, finance, and operational records live in separate files—creating duplicate work and conflicting versions of the truth.",
  },
  {
    number: "02",
    title: "Repetitive manual tasks and follow-ups",
    description:
      "Skilled team members lose hours every week copying data, sending routine reminders, and chasing updates that structured automation can handle cleanly.",
  },
  {
    number: "03",
    title: "Lack of centralized operational visibility",
    description:
      "Leadership has to wait on manual status compilations to answer basic questions about pipeline health, overdue receivables, or team execution.",
  },
  {
    number: "04",
    title: "Unstructured approvals and accountability",
    description:
      "Decisions stall inside email threads and informal chat messages with no clear ownership, deadline tracking, or reliable audit trail.",
  },
  {
    number: "05",
    title: "Difficulty scaling existing processes",
    description:
      "Workflows held together by tribal knowledge and heroics work at small volume—but strain rapidly as clients, orders, and headcount grow.",
  },
] as const;

export const APPROACH_STEPS = [
  {
    step: "01",
    title: "Understand",
    description:
      "Study the business model, teams, existing processes, and operational requirements.",
  },
  {
    step: "02",
    title: "Analyze",
    description:
      "Identify bottlenecks, redundant activities, and opportunities for improvement.",
  },
  {
    step: "03",
    title: "Engineer",
    description:
      "Design and build systems, workflows, integrations, and automation.",
  },
  {
    step: "04",
    title: "Implement",
    description:
      "Deploy solutions with appropriate access controls, documentation, and testing.",
  },
  {
    step: "05",
    title: "Optimize",
    description:
      "Monitor performance, refine workflows, and improve operational effectiveness.",
  },
] as const;

export const METHODOLOGY_STAGES = [
  {
    stage: "01",
    title: "Discovery",
    phase: "Alignment",
    activity:
      "Understand business goals, team structures, existing tools, operational friction, and priorities.",
    output: "Requirement document",
  },
  {
    stage: "02",
    title: "Operational Assessment",
    phase: "Diagnosis",
    activity:
      "Map current workflows end to end, uncover bottlenecks, duplicate steps, and data inconsistencies.",
    output: "Process assessment",
  },
  {
    stage: "03",
    title: "Process Optimization",
    phase: "Simplification",
    activity:
      "Remove unnecessary handoffs, standardize rules, and clarify ownership before automating anything.",
    output: "Optimized workflow map",
  },
  {
    stage: "04",
    title: "System Architecture",
    phase: "Blueprint",
    activity:
      "Design data structures, access roles, automation triggers, reporting views, and integration points.",
    output: "Technical blueprint",
  },
  {
    stage: "05",
    title: "Engineering & Development",
    phase: "Build",
    activity:
      "Develop and configure business systems, portals, dashboards, and rule-based automation pipelines.",
    output: "Working application",
  },
  {
    stage: "06",
    title: "Integration & Testing",
    phase: "Verification",
    activity:
      "Connect email, messaging, and data sources; validate functionality, edge cases, and access controls.",
    output: "Integrated & tested system",
  },
  {
    stage: "07",
    title: "Deployment & Onboarding",
    phase: "Launch",
    activity:
      "Roll out with structured documentation, SOPs, role configuration, and guided team onboarding.",
    output: "Operational system",
  },
  {
    stage: "08",
    title: "Continuous Optimization",
    phase: "Evolution",
    activity:
      "Monitor system adoption and performance, gather team feedback, and refine workflows over time.",
    output: "Continuous improvement plan",
  },
] as const;

export const WHY_STACKDROVE = [
  {
    title: "Business-first engineering",
    description:
      "Every design decision starts from operational outcomes and real team workflows—not software buzzwords.",
  },
  {
    title: "Process-oriented implementation",
    description:
      "We clarify ownership, rules, and exceptions before writing code or automating handoffs.",
  },
  {
    title: "Connected operational workflows",
    description:
      "Systems communicate with each other so customer, HR, task, and finance data stay aligned.",
  },
  {
    title: "Customizable systems",
    description:
      "Built around how your business actually needs to operate instead of forcing rigid generic templates.",
  },
  {
    title: "Centralized visibility",
    description:
      "Management dashboards and structured registers turn scattered updates into reliable operational insight.",
  },
  {
    title: "Scalable architecture",
    description:
      "Clean data models, access controls, and modular workflows designed to grow alongside your operations.",
  },
] as const;

export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  challenges: string[];
  relevantSystemSlugs: string[];
  iconKey:
    | "briefcase"
    | "cpu"
    | "users"
    | "trending-up"
    | "heart-pulse"
    | "graduation-cap"
    | "building-2";
}

export const TARGET_INDUSTRIES: IndustryItem[] = [
  {
    id: "professional-services",
    name: "Professional Services",
    summary:
      "Consulting firms, advisory practices, and service agencies balancing client delivery, billing cycles, and follow-ups.",
    challenges: [
      "Manual lead follow-ups and proposal tracking",
      "Delayed invoice chasing and receivable visibility",
      "Disconnected client communication and task handoffs",
    ],
    relevantSystemSlugs: ["crm", "invoice-automation", "task-management"],
    iconKey: "briefcase",
  },
  {
    id: "it-technology",
    name: "IT & Technology",
    summary:
      "Growing software and IT service teams standardizing internal HR, support intake, asset allocation, and reporting.",
    challenges: [
      "Unstructured internal support requests across chat channels",
      "Laptop and hardware asset tracking in spreadsheets",
      "Manual attendance, leave, and reimbursement workflows",
    ],
    relevantSystemSlugs: ["hrms", "helpdesk", "inventory-management"],
    iconKey: "cpu",
  },
  {
    id: "recruitment-staffing",
    name: "Recruitment & Staffing",
    summary:
      "Staffing operations managing high-volume pipelines, candidate/client communication, approvals, and operational reporting.",
    challenges: [
      "Fragmented client and requirement follow-up tracking",
      "Repetitive status messaging and scheduling coordination",
      "Consolidating activity data across recruiters into MIS reports",
    ],
    relevantSystemSlugs: ["crm", "customer-communication", "mis-dashboard"],
    iconKey: "users",
  },
  {
    id: "sales-distribution",
    name: "Sales & Distribution",
    summary:
      "Field and inside sales organizations coordinating leads, stock awareness, receivables follow-up, and performance visibility.",
    challenges: [
      "Lead records spread across individual team spreadsheets",
      "Missed payment follow-ups on credit invoices",
      "Low visibility into stock movements and pending orders",
    ],
    relevantSystemSlugs: ["crm", "invoice-automation", "inventory-management"],
    iconKey: "trending-up",
  },
  {
    id: "healthcare-administration",
    name: "Healthcare Administration",
    summary:
      "Administrative teams in clinics and healthcare services looking to structure scheduling, staff records, and internal coordination.",
    challenges: [
      "Manual appointment booking and rescheduling conflicts",
      "Paper-heavy staff documentation and leave approvals",
      "Inconsistent administrative reporting across units",
    ],
    relevantSystemSlugs: ["booking-management", "hrms", "dme"],
    iconKey: "heart-pulse",
  },
  {
    id: "education-training",
    name: "Education & Training",
    summary:
      "Institutes and training organizations coordinating inquiry pipelines, batch scheduling, fee reminders, and data quality.",
    challenges: [
      "Inquiry follow-ups lost across phone logs and sheets",
      "Manual fee or communication reminders",
      "Duplicate student/learner records across spreadsheets",
    ],
    relevantSystemSlugs: [
      "crm",
      "customer-communication",
      "booking-management",
      "dme",
    ],
    iconKey: "graduation-cap",
  },
  {
    id: "growing-smes",
    name: "Growing SMEs",
    summary:
      "Owner-led and scaling small-to-midsize businesses replacing spreadsheet sprawl with unified operational infrastructure.",
    challenges: [
      "Over-reliance on manual coordination and founder oversight",
      "No centralized MIS connecting sales, HR, and finance",
      "Ad-hoc workflows that break as transaction volume rises",
    ],
    relevantSystemSlugs: ["mis-dashboard", "workflow-automation", "hrms", "crm"],
    iconKey: "building-2",
  },
];

export interface BlueprintItem {
  id: string;
  code: string;
  title: string;
  category: string;
  statusLabel: string;
  scenario: string;
  bottlenecks: string[];
  engineeredArchitecture: string[];
  workflowShift: {
    before: string;
    after: string;
  };
  linkedSystemSlugs: string[];
}

export const REFERENCE_BLUEPRINTS: BlueprintItem[] = [
  {
    id: "sales-receivables-alignment",
    code: "BP-01",
    title: "Connected Sales Pipeline to Invoice Recovery",
    category: "Revenue Operations",
    statusLabel: "Reference Architecture Blueprint",
    scenario:
      "A growing B2B service organization tracking inquiries in one spreadsheet, sales follow-ups in personal notes, and unpaid invoices in a separate accounts file.",
    bottlenecks: [
      "Leads go cold when owners forget manual follow-up dates",
      "Closed deals require manual re-entry for billing and tracking",
      "Overdue invoices are chased inconsistently without reminder logs",
    ],
    engineeredArchitecture: [
      "Centralized CRM pipeline with lead ownership and scheduled next actions",
      "Structured invoice register linked directly to customer records",
      "Automated email and WhatsApp Cloud API due-date reminders with stop rules on payment",
      "Unified management view showing active pipeline alongside pending receivables",
    ],
    workflowShift: {
      before:
        "Multiple disconnected sheets, manual reminder drafting, and delayed end-of-month visibility.",
      after:
        "Single customer timeline from initial inquiry through invoice collection, with automated follow-up logs.",
    },
    linkedSystemSlugs: ["crm", "invoice-automation", "customer-communication"],
  },
  {
    id: "hr-operations-standardization",
    code: "BP-02",
    title: "Unified Employee Lifecycle & Approval Portal",
    category: "People & Administration",
    statusLabel: "Reference Architecture Blueprint",
    scenario:
      "An expanding SME handling employee documents in shared drives, attendance in monthly exports, leave requests on chat apps, and hardware assets without handover logs.",
    bottlenecks: [
      "HR spends excessive time locating documents and updating attendance sheets",
      "Leave and expense approvals lack clear escalation or audit records",
      "Company assets are hard to verify during onboarding or exit",
    ],
    engineeredArchitecture: [
      "Role-based HRMS portal covering directory, attendance, leave, and documents",
      "Automated manager approval routing with status notifications",
      "Structured asset allocation and offboarding clearance checklists",
      "Standardized HR letter templates and appraisal record tracking",
    ],
    workflowShift: {
      before:
        "Chat-based approvals, fragmented folders, and manual reconciliation before payroll.",
      after:
        "Centralized, auditable self-service workflows for employees, managers, and HR.",
    },
    linkedSystemSlugs: ["hrms", "expense-reimbursement", "workflow-automation"],
  },
  {
    id: "data-to-mis-foundation",
    code: "BP-03",
    title: "Data Quality Governance to Executive MIS",
    category: "Operational Intelligence",
    statusLabel: "Reference Architecture Blueprint",
    scenario:
      "Leadership teams relying on weekly manually compiled spreadsheet packs where department figures frequently disagree due to unvalidated entries and duplicates.",
    bottlenecks: [
      "Hours lost manually cleaning and merging operational files",
      "Duplicate records skewing counts and follow-up queues",
      "Inconsistent KPI definitions across sales, ops, and finance",
    ],
    engineeredArchitecture: [
      "DME-style data validation rules and master record ownership",
      "Standardized KPI definitions mapped to structured operational tables",
      "Exception flags surfacing incomplete or conflicting records early",
      "Role-scoped MIS dashboard delivering consistent operational summaries",
    ],
    workflowShift: {
      before:
        "Late, manually assembled spreadsheets debated during management reviews.",
      after:
        "Validated, structured operational data feeding dependable management dashboards.",
    },
    linkedSystemSlugs: ["dme", "mis-dashboard", "workflow-automation"],
  },
];

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedSystemSlugs: string[];
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "why-automating-broken-processes-creates-faster-chaos",
    title: "Why Automating a Broken Process Only Creates Faster Chaos",
    category: "Process Engineering",
    readTime: "4 min read",
    summary:
      "Before configuring triggers, webhooks, or AI steps, growing businesses need clear ownership, simplified handoffs, and standardized decision rules.",
    keyTakeaways: [
      "Automation amplifies the quality of the underlying process—good or bad.",
      "Always map the current workflow and eliminate unnecessary steps first.",
      "Clear exception handling matters more than automating the happy path.",
    ],
    sections: [
      {
        heading: "The common automation trap",
        paragraphs: [
          "When operations feel overwhelmed by manual work, the instinctive reaction is to buy a tool or build an automation script immediately. The team takes every approval loop, redundant spreadsheet copy, and vague handoff and translates it straight into software.",
          "The outcome is rarely relief. Instead, teams end up with brittle workflows that fire confusing notifications, stall on edge cases, and require constant manual workarounds behind the scenes.",
        ],
      },
      {
        heading: "Simplify before you automate",
        paragraphs: [
          "Effective business systems engineering starts with disciplined process optimization. Who actually needs to approve a request? Which fields are genuinely required at intake? Where do tasks routinely wait without an owner?",
          "Removing two unnecessary handoffs often eliminates more friction than writing complex automation logic to route around them.",
        ],
      },
      {
        heading: "A practical sequencing rule",
        paragraphs: [
          "Document the current reality, challenge every manual step, standardize the rules and data formats, and only then engineer the system and automation layer. That discipline keeps systems maintainable long after launch.",
        ],
      },
    ],
    relatedSystemSlugs: ["workflow-automation", "task-management"],
  },
  {
    slug: "signs-your-business-has-outgrown-spreadsheets",
    title: "5 Operational Signs Your Business Has Outgrown Spreadsheets",
    category: "Business Systems",
    readTime: "5 min read",
    summary:
      "Spreadsheets are exceptional starting tools—until version conflicts, missed follow-ups, and manual consolidations start slowing down growth.",
    keyTakeaways: [
      "Spreadsheets excel at flexible analysis but struggle as multi-user operational systems.",
      "Access control, audit trails, and automated reminders mark the transition point.",
      "Replacing sheets incrementally reduces operational disruption.",
    ],
    sections: [
      {
        heading: "Why spreadsheets stop scaling",
        paragraphs: [
          "Early-stage businesses rightly rely on spreadsheets because they are fast, familiar, and flexible. Problems begin when the same workbook becomes a CRM, an invoice tracker, a task list, and a management report simultaneously.",
          "As more people edit the file, columns drift, accidental overwrites happen, and nobody can tell with certainty which version represents reality.",
        ],
      },
      {
        heading: "Five clear signals to look for",
        paragraphs: [
          "First, multiple copies of the same tracker exist across team members. Second, staff routinely copy data manually from one sheet to another just to prepare updates. Third, follow-ups depend on someone remembering to open a file each morning.",
          "Fourth, you cannot restrict who views or edits sensitive rows cleanly. Fifth, leadership spends meetings verifying numbers instead of acting on them.",
        ],
      },
      {
        heading: "Moving forward pragmatically",
        paragraphs: [
          "Transitioning off spreadsheets does not require replacing every tool overnight. Start with the single workflow causing the highest coordination pain—often sales follow-ups, employee records, or invoice tracking—engineer a structured system around it, and connect reporting afterward.",
        ],
      },
    ],
    relatedSystemSlugs: ["crm", "hrms", "dme"],
  },
  {
    slug: "designing-mis-dashboards-leaders-actually-use",
    title: "Designing MIS Dashboards That Leaders Actually Use",
    category: "Operational Intelligence",
    readTime: "4 min read",
    summary:
      "A strong management dashboard does not overwhelm with vanity charts—it clarifies accountability, highlights exceptions, and supports weekly decisions.",
    keyTakeaways: [
      "Start with the recurring decisions leadership needs to make.",
      "Pair high-level summaries with clear exception and overdue queues.",
      "Clean master data is the prerequisite for trustworthy reporting.",
    ],
    sections: [
      {
        heading: "More charts rarely equal better visibility",
        paragraphs: [
          "Many reporting projects fail quietly because dashboards display dozens of visually crowded charts that fail to answer basic operational questions. Leaders glance at them once and return to asking managers for updates over messages.",
        ],
      },
      {
        heading: "Focus on decisions and exceptions",
        paragraphs: [
          "An actionable MIS view answers three things quickly: what is moving as expected, what is stuck or overdue, and who owns the next step. Combining crisp KPI totals with exception lists—such as pending approvals, aging invoices, or stalled leads—drives real operational follow-through.",
        ],
      },
      {
        heading: "Protect data integrity upstream",
        paragraphs: [
          "Dashboards can only be as dependable as the records feeding them. Establishing consistent entry rules, validation checks, and ownership through structured data management ensures leadership trusts the screen every single week.",
        ],
      },
    ],
    relatedSystemSlugs: ["mis-dashboard", "dme", "invoice-automation"],
  },
  {
    slug: "data-management-as-operational-infrastructure",
    title: "Why Structured Data Management Is the Backbone of Automation",
    category: "Data Management",
    readTime: "4 min read",
    summary:
      "Duplicate records, inconsistent formatting, and unvalidated entries silently break workflows long before anyone notices a bug in the dashboard.",
    keyTakeaways: [
      "Master data consistency prevents downstream errors in CRM, billing, and MIS.",
      "Validation belongs at data entry, not during painful month-end cleanup.",
      "Dedicated data governance prepares growing businesses for intelligent automation.",
    ],
    sections: [
      {
        heading: "The hidden cost of messy records",
        paragraphs: [
          "When one sheet stores a client under a short nickname, another uses a misspelled email, and a third leaves due dates blank, automated workflows cannot connect the dots reliably. Payment reminders fail, reports double-count records, and teams lose confidence in the system.",
        ],
      },
      {
        heading: "Governance without bureaucracy",
        paragraphs: [
          "Good data management does not mean slowing teams down with heavy paperwork. It means designing simple controlled forms, dropdown standards, required field checks, and clear ownership for reviewing duplicates or exceptions.",
        ],
      },
      {
        heading: "Where DME fits",
        paragraphs: [
          "That operational gap is why StackDrove frames Data Management Executive (DME) as a dedicated solution concept—turning data hygiene from an occasional crisis cleanup into a predictable, repeatable business workflow.",
        ],
      },
    ],
    relatedSystemSlugs: ["dme", "mis-dashboard", "crm"],
  },
];

export const DME_CAPABILITIES = [
  {
    title: "Centralized Data Records",
    description:
      "Consolidate scattered spreadsheets and operational registers into one structured, searchable master repository.",
  },
  {
    title: "Master Data Management",
    description:
      "Establish consistent naming conventions, identifiers, and category standards across clients, staff, items, and vendors.",
  },
  {
    title: "Input Validation & Controls",
    description:
      "Catch missing fields, malformed contacts, and invalid dates right at the point of entry instead of during month-end cleanup.",
  },
  {
    title: "Data Quality Monitoring",
    description:
      "Surface incomplete rows, potential duplicates, and stale records systematically so quality remains visible.",
  },
  {
    title: "Reporting & Clean Exports",
    description:
      "Generate standardized, review-ready datasets and structured exports that plug directly into MIS dashboards.",
  },
  {
    title: "Role-Based Access Governance",
    description:
      "Define clearly who can add, edit, approve, or export operational records while preserving change history.",
  },
] as const;

export const DME_CHALLENGES = [
  "Duplicate customer, vendor, or employee records across multiple files",
  "Inconsistent formatting that breaks formulas and reporting filters",
  "Manual data consolidation consuming hours before management reviews",
  "Unreliable MIS dashboards driven by incomplete or unverified entries",
  "Lack of clear ownership over who maintains authoritative master records",
] as const;
