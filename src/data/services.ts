export interface ServiceItem {
  id: string;
  order: string;
  title: string;
  shortTitle: string;
  summary: string;
  problem: string;
  deliverables: string[];
  typicalApplications: string[];
  relatedSystemSlugs: string[];
  iconKey:
    | "git-merge"
    | "zap"
    | "layers"
    | "bar-chart-3"
    | "cpu"
    | "book-open";
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "process-optimization",
    order: "01",
    title: "Process Optimization",
    shortTitle: "Process Optimization",
    summary:
      "Identify operational bottlenecks, eliminate unnecessary steps, standardize workflows, and improve process efficiency.",
    problem:
      "Businesses frequently try to patch slow operations with new software—without first removing redundant handoffs, unclear approvals, and inconsistent habits.",
    deliverables: [
      "End-to-end process mapping",
      "Operational bottleneck identification",
      "Simplified future-state workflow design",
      "Standard Operating Procedures (SOPs)",
      "Clear ownership & accountability matrices",
    ],
    typicalApplications: [
      "Lead-to-order sales workflows",
      "Employee onboarding and exit flows",
      "Invoice billing and payment follow-up",
      "Cross-department approval cycles",
    ],
    relatedSystemSlugs: ["workflow-automation", "task-management"],
    iconKey: "git-merge",
  },
  {
    id: "workflow-automation",
    order: "02",
    title: "Workflow Automation",
    shortTitle: "Workflow Automation",
    summary:
      "Automate repetitive business tasks, notifications, approvals, communication, and cross-functional processes.",
    problem:
      "Valuable team time is lost every day on copy-paste data updates, manual follow-up reminders, inbox approvals, and repetitive customer notifications.",
    deliverables: [
      "Rule-based automated workflows",
      "Event triggers and conditional routing",
      "Multi-level approval chains",
      "Email & WhatsApp Cloud API notifications",
      "Escalation logic & execution audit logs",
    ],
    typicalApplications: [
      "Automated invoice reminders",
      "Instant lead assignment and alerts",
      "Scheduled status and follow-up messages",
      "Approval routing across HR and finance",
    ],
    relatedSystemSlugs: [
      "workflow-automation",
      "invoice-automation",
      "customer-communication",
    ],
    iconKey: "zap",
  },
  {
    id: "business-systems-engineering",
    order: "03",
    title: "Business Systems Engineering",
    shortTitle: "Systems Engineering",
    summary:
      "Design and develop integrated CRM, HRMS, operational portals, task management systems, and custom business applications.",
    problem:
      "Generic off-the-shelf software forces teams into rigid templates, while disconnected spreadsheets break down as headcount and transaction volume grow.",
    deliverables: [
      "Custom CRM & sales pipeline systems",
      "HRMS & employee self-service portals",
      "Task, delegation & operations portals",
      "Role-based access & structured data schemas",
      "Tool and API integrations",
    ],
    typicalApplications: [
      "Centralized customer & lead platforms",
      "Internal HR & attendance operations",
      "Service request & asset portals",
      "Unified operational back-offices",
    ],
    relatedSystemSlugs: ["crm", "hrms", "task-management", "helpdesk"],
    iconKey: "layers",
  },
  {
    id: "dashboards-operational-intelligence",
    order: "04",
    title: "Dashboards & Operational Intelligence",
    shortTitle: "Dashboards & Reporting",
    summary:
      "Transform business data into management dashboards, KPI reports, performance monitoring, and decision-support systems.",
    problem:
      "Leadership often relies on manually stitched spreadsheets compiled once a week or month—leaving operational blind spots and inconsistent numbers across teams.",
    deliverables: [
      "Centralized MIS dashboards",
      "Standardized KPI definitions & views",
      "Department-wise operational scorecards",
      "Data validation & consolidation pipelines",
      "Automated periodic management reports",
    ],
    typicalApplications: [
      "Founder & CEO daily operations overview",
      "Sales pipeline & follow-up visibility",
      "Outstanding receivables aging dashboards",
      "Data quality and completeness tracking",
    ],
    relatedSystemSlugs: ["mis-dashboard", "dme"],
    iconKey: "bar-chart-3",
  },
  {
    id: "intelligent-operations-automation",
    order: "05",
    title: "Intelligent Operations Automation",
    shortTitle: "Intelligent Automation",
    summary:
      "Apply practical automation and structured data extraction to reduce manual effort, classify requests, and speed up operational workflows.",
    problem:
      "High-volume unstructured information—inquiries, documents, updates, and notes—slows teams down when every classification or summary requires manual effort.",
    deliverables: [
      "Practical workflow automation integrations",
      "Structured information extraction & tagging",
      "Automated summaries & operational routing",
      "Human-in-the-loop review checkpoints",
      "Guardrails for accuracy and privacy",
    ],
    typicalApplications: [
      "Lead/inquiry classification and triage",
      "Document & request data structuring",
      "Management summary drafting",
      "Knowledge-assisted internal operations",
    ],
    relatedSystemSlugs: ["workflow-automation", "customer-communication", "dme"],
    iconKey: "cpu",
  },
  {
    id: "operations-enablement",
    order: "06",
    title: "Operations Enablement",
    shortTitle: "Operations Enablement",
    summary:
      "SOP development, operational documentation, reporting structures, process standardization, and system adoption.",
    problem:
      "Even well-engineered systems underperform if teams lack clear documentation, standardized operating habits, and practical onboarding support.",
    deliverables: [
      "System & process documentation",
      "Role-specific operating SOPs",
      "Reporting cadence & review templates",
      "Team onboarding walkthroughs",
      "Post-deployment adoption refinement",
    ],
    typicalApplications: [
      "Transitioning teams off spreadsheets",
      "Standardizing multi-team data entry",
      "Establishing weekly MIS review rhythms",
      "Onboarding new operational staff",
    ],
    relatedSystemSlugs: ["dme", "hrms", "task-management"],
    iconKey: "book-open",
  },
];
