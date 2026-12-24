import type { SystemStatus } from "@/lib/site-config";

export type SystemCategory =
  | "Business Management"
  | "Finance & Administration"
  | "Operations"
  | "Intelligence"
  | "Automation";

export type SystemGroup =
  | "Business Management Systems"
  | "Financial & Administrative Systems"
  | "Business Intelligence & Automation Systems";

export interface SystemWorkflowStep {
  step: number;
  title: string;
  description: string;
}

export interface SystemItem {
  id: string;
  order: string;
  slug: string;
  name: string;
  shortName: string;
  category: SystemCategory;
  group: SystemGroup;
  domainTags: string[];
  status: SystemStatus;
  statusNote: string;
  featured: boolean;
  iconKey:
    | "users"
    | "briefcase"
    | "check-square"
    | "life-buoy"
    | "package"
    | "file-text"
    | "receipt"
    | "calendar"
    | "bar-chart"
    | "workflow"
    | "message-square"
    | "database";
  previewType:
    | "crm"
    | "hrms"
    | "tasks"
    | "helpdesk"
    | "inventory"
    | "invoice"
    | "expense"
    | "booking"
    | "mis"
    | "workflow"
    | "comms"
    | "dme";
  shortDescription: string;
  purpose: string;
  businessChallenge: string;
  challengePoints: string[];
  solutionOverview: string;
  targetUsers: string[];
  coreModules: string[];
  features: string[];
  workflowSteps: SystemWorkflowStep[];
  supportedIntegrations: string[];
  businessValue: string[];
  systemCapabilities: string[];
  relatedSlugs: string[];
}

export const SYSTEM_CATEGORIES: ("All" | SystemCategory)[] = [
  "All",
  "Business Management",
  "Finance & Administration",
  "Operations",
  "Intelligence",
  "Automation",
];

export const SYSTEMS_CATALOGUE: SystemItem[] = [
  {
    id: "crm",
    order: "01",
    slug: "crm",
    name: "CRM & Sales Pipeline Management",
    shortName: "CRM & Sales Pipeline",
    category: "Business Management",
    group: "Business Management Systems",
    domainTags: ["Sales Operations", "Customer Management"],
    status: "implemented",
    statusNote: "Implemented capability",
    featured: true,
    iconKey: "briefcase",
    previewType: "crm",
    shortDescription:
      "A centralized platform to manage leads, customer relationships, sales activities, and structured follow-up workflows.",
    purpose:
      "Centralize customer information, manage leads, monitor sales activities, and establish a structured follow-up process.",
    businessChallenge:
      "Growing sales teams often track prospects across personal spreadsheets, notebooks, emails, and messaging threads. Without a unified record, follow-ups slip through the cracks, lead ownership becomes ambiguous, and leadership loses visibility into pipeline health.",
    challengePoints: [
      "Leads scattered across spreadsheets and personal devices",
      "Missed follow-ups due to lack of scheduling discipline",
      "Inconsistent customer history and handoff records",
      "Limited management visibility into active pipeline stages",
    ],
    solutionOverview:
      "StackDrove engineers a structured CRM tailored to your actual sales stages, qualification criteria, and ownership rules. Every lead enters a single controlled pipeline with clear status transitions, follow-up queues, activity logs, and management reporting.",
    targetUsers: [
      "Sales teams",
      "Business development executives",
      "Sales managers",
      "Business owners",
    ],
    coreModules: [
      "Lead Management",
      "Sales Pipeline",
      "Customer Directory",
      "Follow-up Tracking",
      "Activity History",
      "Analytics Dashboard",
    ],
    features: [
      "Lead and customer database with structured fields",
      "Visual sales pipeline stage management",
      "Lead assignment and clear ownership tracking",
      "Follow-up scheduling and reminder queues",
      "Complete interaction and communication history",
      "Customer categorization and segmentation",
      "Sales activity monitoring by executive",
      "Management reporting and pipeline summaries",
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Lead enters the system",
        description:
          "Captured from website inquiries, manual entry, referrals, or integrated lead sources into a single queue.",
      },
      {
        step: 2,
        title: "Categorized and assigned",
        description:
          "Lead source, priority, and segment are tagged and assigned to the right sales executive with ownership logged.",
      },
      {
        step: 3,
        title: "Structured follow-up initiated",
        description:
          "Next action dates and call/message tasks keep every active prospect moving without relying on memory.",
      },
      {
        step: 4,
        title: "Activities and status updated",
        description:
          "Calls, notes, proposals, and stage transitions remain attached to the unified customer timeline.",
      },
      {
        step: 5,
        title: "Management monitors pipeline",
        description:
          "Leadership reviews stage distribution, pending follow-ups, and executive activity in real time.",
      },
    ],
    supportedIntegrations: [
      "Website inquiry forms & webhooks",
      "Email notifications & SMTP / Google Workspace",
      "WhatsApp Cloud API messaging",
      "CSV / Spreadsheet import & export",
      "MIS & reporting dashboards",
    ],
    businessValue: [
      "Better customer data organization and record consistency",
      "Improved follow-up discipline across the sales team",
      "Greater visibility into active opportunities and bottlenecks",
      "More structured accountability around lead ownership",
    ],
    systemCapabilities: [
      "Role-based access controls",
      "Structured pipeline reporting",
      "Automated follow-up notifications",
      "Activity audit history",
    ],
    relatedSlugs: [
      "customer-communication",
      "invoice-automation",
      "mis-dashboard",
    ],
  },
  {
    id: "hrms",
    order: "02",
    slug: "hrms",
    name: "HRMS & Employee Management",
    shortName: "HRMS & Employee Mgmt",
    category: "Business Management",
    group: "Business Management Systems",
    domainTags: ["Human Resources", "Employee Operations"],
    status: "implemented",
    statusNote: "Implemented capability",
    featured: true,
    iconKey: "users",
    previewType: "hrms",
    shortDescription:
      "Manage employee records, attendance, leave approvals, documents, assets, appraisals, and HR workflows in one portal.",
    purpose:
      "Manage employee information and centralize HR processes through a unified employee management system.",
    businessChallenge:
      "As headcount expands, managing employee documents in folders, tracking leave via messages, handling approvals over email, and reconciling attendance across spreadsheets creates recurring administrative friction and inconsistent records.",
    challengePoints: [
      "Employee records and documents scattered across folders",
      "Manual leave, travel, and expense approval chains",
      "Inconsistent attendance and asset allocation tracking",
      "Repetitive administrative effort for HR letter and exit processes",
    ],
    solutionOverview:
      "StackDrove engineers a centralized HRMS aligned with your organization's policies, approval hierarchy, and access roles—giving employees self-service clarity while giving HR and management a single operational source of truth.",
    targetUsers: ["HR teams", "Managers", "Administrators", "Employees"],
    coreModules: [
      "Employee Directory",
      "Attendance & Leave",
      "Document Vault",
      "Asset Allocation",
      "Appraisals & Rewards",
      "Payroll & Exit Workflows",
    ],
    features: [
      "Centralized employee directory and profiles",
      "Attendance management and daily logs",
      "Leave requests, balances, and multi-level approvals",
      "Company holiday calendar",
      "Employee document management",
      "Asset allocation and return tracking",
      "Employee rewards and appraisal records",
      "Travel and expense approval workflows",
      "HR letters and payroll-related workflows",
      "Resignation and offboarding management",
      "Role-based employee and manager access",
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Employee profile onboarded",
        description:
          "Core identity, department, reporting manager, documents, and role permissions are recorded centrally.",
      },
      {
        step: 2,
        title: "Daily operations logged",
        description:
          "Attendance, leave applications, and asset assignments stay updated inside the same workspace.",
      },
      {
        step: 3,
        title: "Requests routed for approval",
        description:
          "Leave, travel, expense, and HR requests move automatically to the designated manager and HR reviewer.",
      },
      {
        step: 4,
        title: "Lifecycle events managed",
        description:
          "Appraisals, letters, payroll inputs, and offboarding checklists follow consistent documented workflows.",
      },
      {
        step: 5,
        title: "HR & leadership visibility",
        description:
          "Consolidated summaries support workforce planning, policy compliance, and timely administration.",
      },
    ],
    supportedIntegrations: [
      "Email & notification services",
      "Document storage & PDF letter templates",
      "Attendance CSV / biometric export ingestion",
      "Expense & payroll reporting exports",
      "MIS & executive dashboards",
    ],
    businessValue: [
      "Single structured source of truth for employee records",
      "Faster, traceable approval workflows across departments",
      "Reduced manual administrative overhead for HR teams",
      "Stronger asset accountability and document governance",
    ],
    systemCapabilities: [
      "Granular role-based access",
      "Approval audit trail",
      "Document version control",
      "Department-level reporting",
    ],
    relatedSlugs: [
      "expense-reimbursement",
      "task-management",
      "workflow-automation",
    ],
  },
  {
    id: "task-management",
    order: "03",
    slug: "task-management",
    name: "Task & Delegation Management",
    shortName: "Task & Delegation",
    category: "Business Management",
    group: "Business Management Systems",
    domainTags: ["Productivity", "Team Operations"],
    status: "in_development",
    statusNote: "System development experience",
    featured: true,
    iconKey: "check-square",
    previewType: "tasks",
    shortDescription:
      "Establish accountability and execution visibility across assigned tasks, delegations, priorities, deadlines, and escalations.",
    purpose:
      "Establish accountability and visibility across assigned tasks, responsibilities, deadlines, and team execution.",
    businessChallenge:
      "When work is delegated verbally or buried inside chat groups, responsibilities blur, deadlines drift silently, and managers spend significant time chasing status updates instead of addressing real blockers.",
    challengePoints: [
      "Unclear task ownership and delegated responsibilities",
      "Delayed deliverables with no early escalation triggers",
      "Status updates fragmented across calls and chat apps",
      "Limited visibility into team workload and completion patterns",
    ],
    solutionOverview:
      "A structured task and delegation environment where every assignment carries an owner, priority, deadline, status history, and review loop—backed by approval and escalation rules so nothing goes unmonitored.",
    targetUsers: [
      "Team leaders",
      "Operations managers",
      "Department heads",
      "Employees",
    ],
    coreModules: [
      "Task Assignment",
      "Delegation Queues",
      "Priority & Deadlines",
      "Comments & Updates",
      "Approval & Escalation",
      "Management Overview",
    ],
    features: [
      "Structured task creation and owner assignment",
      "Multi-level delegation workflows",
      "Priority classification and deadline tracking",
      "Real-time status monitoring across stages",
      "Team-level and department-level task visibility",
      "Threaded task comments and progress updates",
      "Approval checkpoints and overdue escalation rules",
      "Management overview of pending and delayed items",
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Work item defined",
        description:
          "Tasks are created with clear scope, priority, expected deliverable, and due date.",
      },
      {
        step: 2,
        title: "Delegated with ownership",
        description:
          "Assigned directly to an accountable team member with instant notification and acceptance status.",
      },
      {
        step: 3,
        title: "Tracked through execution",
        description:
          "Progress notes, updates, and blockers stay attached to the task record for full context.",
      },
      {
        step: 4,
        title: "Reviewed or escalated",
        description:
          "Completed work moves through approval; overdue or stalled items trigger escalation rules.",
      },
      {
        step: 5,
        title: "Execution reviewed",
        description:
          "Managers monitor completion status and recurring bottlenecks across departments.",
      },
    ],
    supportedIntegrations: [
      "Email & WhatsApp task reminders",
      "Workflow automation triggers",
      "HRMS team & department hierarchy",
      "MIS performance summaries",
    ],
    businessValue: [
      "Clear ownership for every delegated activity",
      "Fewer missed deadlines and silent delays",
      "Reduced status-chasing time for managers",
      "Consistent execution visibility across teams",
    ],
    systemCapabilities: [
      "Role-based team scopes",
      "Deadline & escalation alerts",
      "Threaded update history",
      "Exportable status summaries",
    ],
    relatedSlugs: ["workflow-automation", "hrms", "mis-dashboard"],
  },
  {
    id: "helpdesk",
    order: "04",
    slug: "helpdesk",
    name: "Helpdesk & Ticket Management",
    shortName: "Helpdesk & Tickets",
    category: "Operations",
    group: "Business Management Systems",
    domainTags: ["IT Operations", "Customer Support"],
    status: "solution_concept",
    statusNote: "Solution category",
    featured: false,
    iconKey: "life-buoy",
    previewType: "helpdesk",
    shortDescription:
      "Centralize internal IT or customer support requests into structured ticket queues with ownership, priority, and resolution tracking.",
    purpose:
      "Centralize support requests, track resolution progress, and create structured service management workflows.",
    businessChallenge:
      "Support issues arriving through phone calls, ad-hoc emails, WhatsApp messages, and hallway requests are easy to lose, hard to prioritize, and impossible to analyze for recurring root causes.",
    challengePoints: [
      "Support requests lost across calls, emails, and informal chats",
      "No consistent categorization or urgency prioritization",
      "Unclear support ownership and stalled escalations",
      "Missing history of recurring issues and resolution performance",
    ],
    solutionOverview:
      "StackDrove designs structured helpdesk workflows that capture every request as a tracked ticket, assign ownership by category and priority, preserve resolution history, and surface service trends in management dashboards.",
    targetUsers: [
      "IT support teams",
      "Customer support departments",
      "Service businesses",
    ],
    coreModules: [
      "Ticket Intake",
      "Categorization & Priority",
      "Agent Ownership",
      "Escalation Rules",
      "Resolution History",
      "Service Dashboards",
    ],
    features: [
      "Centralized ticket creation and assignment",
      "Structured issue categorization and tags",
      "Priority and severity management",
      "Step-by-step resolution tracking",
      "Support team ownership and handoffs",
      "Escalation management for pending issues",
      "Searchable resolution history",
      "Service performance dashboards",
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Request logged as ticket",
        description:
          "Internal or customer issues are captured with category, priority, and supporting details.",
      },
      {
        step: 2,
        title: "Triaged and routed",
        description:
          "Tickets are assigned to the appropriate support owner based on issue type and queue rules.",
      },
      {
        step: 3,
        title: "Investigation & updates",
        description:
          "All notes, actions, and stakeholder updates remain logged inside the single ticket record.",
      },
      {
        step: 4,
        title: "Resolution & escalation",
        description:
          "Unresolved high-priority issues escalate automatically; solved tickets move to verification.",
      },
      {
        step: 5,
        title: "Service review",
        description:
          "Managers analyze ticket categories and backlog patterns to address root causes.",
      },
    ],
    supportedIntegrations: [
      "Email-to-ticket routing",
      "WhatsApp & notification alerts",
      "Asset & employee directory mapping",
      "MIS service reporting",
    ],
    businessValue: [
      "Zero lost support requests across informal channels",
      "Structured prioritization of urgent operational issues",
      "Clear accountability from intake through closure",
      "Historical insight into recurring support bottlenecks",
    ],
    systemCapabilities: [
      "Queue-based access control",
      "Status transition logs",
      "Escalation rules engine",
      "Service reporting views",
    ],
    relatedSlugs: ["inventory-management", "workflow-automation", "customer-communication"],
  },
  {
    id: "inventory-management",
    order: "05",
    slug: "inventory-management",
    name: "Inventory & Asset Management",
    shortName: "Inventory & Assets",
    category: "Operations",
    group: "Business Management Systems",
    domainTags: ["Inventory", "Asset Operations"],
    status: "solution_concept",
    statusNote: "Solution category",
    featured: false,
    iconKey: "package",
    previewType: "inventory",
    shortDescription:
      "Maintain accurate visibility over stock movements, item registries, business asset allocations, and reorder thresholds.",
    purpose:
      "Maintain visibility over inventory, business assets, allocation, and stock movement.",
    businessChallenge:
      "Manual stock registers and disconnected asset spreadsheets lead to stockouts, unrecorded issues, lost equipment accountability, and slow month-end reconciliation.",
    challengePoints: [
      "Untracked stock-in and stock-out movements",
      "Poor accountability over assigned company assets",
      "Manual inventory counts and delayed adjustments",
      "Inconsistent records across locations or departments",
    ],
    solutionOverview:
      "A structured registry for items and business assets that logs every movement, assignment, and adjustment—giving operations, procurement, and admin teams dependable live visibility and reorder alerts.",
    targetUsers: [
      "Operations teams",
      "Warehouse managers",
      "Administration",
      "Procurement",
    ],
    coreModules: [
      "Item & Product Registry",
      "Stock Movements",
      "Asset Allocation",
      "Adjustments Log",
      "Reorder Alerts",
      "Inventory Dashboard",
    ],
    features: [
      "Structured item, SKU, and product registry",
      "Stock-in and stock-out movement tracking",
      "Employee and department asset assignment",
      "Documented inventory adjustments with reason codes",
      "Threshold-based reorder notifications",
      "Complete asset ownership and handover history",
      "Stock movement and balance reports",
      "Centralized inventory visibility dashboard",
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Item or asset registered",
        description:
          "Catalogued with SKU, category, specification, location, and minimum threshold.",
      },
      {
        step: 2,
        title: "Stock movement recorded",
        description:
          "Every receipt, dispatch, consumption, or return updates quantities with timestamps.",
      },
      {
        step: 3,
        title: "Assets allocated",
        description:
          "Company hardware or equipment is assigned to employees or departments with handover history.",
      },
      {
        step: 4,
        title: "Alerts & adjustments",
        description:
          "Low-stock items trigger reorder notices; discrepancies are recorded with approvals.",
      },
      {
        step: 5,
        title: "Periodic reporting",
        description:
          "Operations reviews utilization, stock levels, and movement summaries.",
      },
    ],
    supportedIntegrations: [
      "HRMS employee directory for asset assignment",
      "Email & notification alerts for reorders",
      "Spreadsheet / ERP import & export",
      "MIS inventory reporting",
    ],
    businessValue: [
      "Stronger accountability for stock and company assets",
      "Reduced surprises from unmonitored low-stock items",
      "Cleaner movement audit trails for audits and reconciliation",
      "Faster operational planning across teams",
    ],
    systemCapabilities: [
      "Movement audit logs",
      "Threshold alerts",
      "Role-restricted adjustments",
      "Exportable stock registers",
    ],
    relatedSlugs: ["hrms", "helpdesk", "mis-dashboard"],
  },
  {
    id: "invoice-automation",
    order: "06",
    slug: "invoice-automation",
    name: "Invoice Follow-up & Payment Recovery",
    shortName: "Invoice Follow-up",
    category: "Finance & Administration",
    group: "Financial & Administrative Systems",
    domainTags: ["Finance Operations", "Receivables"],
    status: "implemented",
    statusNote: "Implemented automation",
    featured: true,
    iconKey: "file-text",
    previewType: "invoice",
    shortDescription:
      "Automate invoice monitoring, due-date tracking, and structured payment reminders to improve receivables discipline.",
    purpose:
      "Automate invoice monitoring and payment follow-up activities to improve receivables visibility and reduce manual chasing.",
    businessChallenge:
      "Finance teams often spend hours manually checking spreadsheets to see which invoices are approaching due dates or overdue, composing repetitive reminder messages, and updating owners on payment status.",
    challengePoints: [
      "Delayed payment follow-ups on overdue accounts",
      "Forgotten reminder schedules during busy billing cycles",
      "Limited real-time visibility into outstanding receivables",
      "Repetitive manual chasing across email and messaging apps",
    ],
    solutionOverview:
      "StackDrove engineers automated invoice registers connected to due-date monitoring and multi-channel reminder workflows—keeping payment status structured and giving leadership clear visibility into pending receivables.",
    targetUsers: [
      "Finance teams",
      "Accounts departments",
      "Business owners",
      "Billing teams",
    ],
    coreModules: [
      "Invoice Register",
      "Due-Date Monitor",
      "Reminder Engine",
      "Follow-up Log",
      "Payment Reconciliation",
      "Receivables Reporting",
    ],
    features: [
      "Centralized invoice register and client mapping",
      "Customer payment status tracking",
      "Pending and overdue invoice identification",
      "Automated due-date monitoring",
      "Structured follow-up scheduling",
      "Automated email and messaging reminders",
      "Real-time payment status updates",
      "Outstanding receivables summary reports",
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Invoice logged in register",
        description:
          "Invoice number, client contact, amount, issue date, and due date are entered or imported.",
      },
      {
        step: 2,
        title: "Due-date monitoring runs",
        description:
          "Automation continuously evaluates upcoming, due-today, and overdue invoice windows.",
      },
      {
        step: 3,
        title: "Reminders dispatched",
        description:
          "Scheduled email or WhatsApp notifications follow a polite, standardized follow-up cadence.",
      },
      {
        step: 4,
        title: "Follow-up & status logged",
        description:
          "Replies, promised dates, and received payments pause further reminders automatically.",
      },
      {
        step: 5,
        title: "Outstanding reporting",
        description:
          "Finance and leadership inspect aging buckets and pending receivables in one dashboard.",
      },
    ],
    supportedIntegrations: [
      "Email & SMTP / Google Workspace",
      "WhatsApp Cloud API templates",
      "Spreadsheet / accounting export sync",
      "MIS & executive reporting",
    ],
    businessValue: [
      "Consistent, timely receivables follow-up without manual chasing",
      "Clear aging and pending payment visibility",
      "Reduced administrative load on billing teams",
      "Better record keeping of every customer payment touchpoint",
    ],
    systemCapabilities: [
      "Rule-based reminder schedules",
      "Communication audit history",
      "Status-triggered stop rules",
      "Receivables aging views",
    ],
    relatedSlugs: ["customer-communication", "workflow-automation", "mis-dashboard"],
  },
  {
    id: "expense-reimbursement",
    order: "07",
    slug: "expense-reimbursement",
    name: "Expense & Reimbursement Management",
    shortName: "Expense & Reimbursement",
    category: "Finance & Administration",
    group: "Financial & Administrative Systems",
    domainTags: ["Finance Administration", "Employee Operations"],
    status: "solution_concept",
    statusNote: "Solution category",
    featured: false,
    iconKey: "receipt",
    previewType: "expense",
    shortDescription:
      "Digitize employee expense claims, receipt attachments, approval routing, verification, and reimbursement tracking.",
    purpose:
      "Digitize employee expense submissions, approvals, verification, and reimbursement tracking.",
    businessChallenge:
      "Paper bills, email-scattered receipts, and informal manager sign-offs slow down reimbursement cycles, create missing documentation risks, and make category-wise financial reconciliation painful.",
    challengePoints: [
      "Paper-based or chat-based reimbursement submissions",
      "Missing or mismatched expense receipts",
      "Approval bottlenecks across managers and finance",
      "Manual reconciliation and unclear claim status",
    ],
    solutionOverview:
      "A clean digital claim workflow where employees submit categorized expenses with attached receipts, managers approve against defined limits, and finance verifies and records payouts inside one auditable ledger.",
    targetUsers: [
      "Employees",
      "Finance teams",
      "HR administrators",
      "Managers",
    ],
    coreModules: [
      "Expense Submission",
      "Receipt Vault",
      "Category Controls",
      "Approval Workflows",
      "Reimbursement Ledger",
      "Finance Summaries",
    ],
    features: [
      "Structured digital expense claim submissions",
      "Receipt and supporting attachment uploads",
      "Category-based expense classification",
      "Multi-step manager and finance approval routing",
      "Real-time claim status tracking for employees",
      "Reimbursement payout records and references",
      "Monthly and category-wise expense summaries",
      "Exportable finance reporting",
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Claim submitted",
        description:
          "Employee records amount, date, category, purpose, and attaches receipt proof.",
      },
      {
        step: 2,
        title: "Manager review",
        description:
          "Reporting manager reviews business justification and approves or requests clarification.",
      },
      {
        step: 3,
        title: "Finance verification",
        description:
          "Accounts verifies receipts, policy alignment, and tax/category coding.",
      },
      {
        step: 4,
        title: "Payout recorded",
        description:
          "Reimbursement reference and date are logged, notifying the employee automatically.",
      },
      {
        step: 5,
        title: "Summary reporting",
        description:
          "Department and category totals roll up into clean finance views.",
      },
    ],
    supportedIntegrations: [
      "HRMS employee & manager hierarchy",
      "Cloud document storage for receipts",
      "Email status notifications",
      "Accounting CSV export",
    ],
    businessValue: [
      "Eliminates lost paper receipts and scattered email claims",
      "Speeds up approval visibility for staff and managers",
      "Simplifies finance verification and audit readiness",
      "Provides structured visibility into operational spend",
    ],
    systemCapabilities: [
      "Approval hierarchy rules",
      "Receipt attachment validation",
      "Claim status timeline",
      "Category export summaries",
    ],
    relatedSlugs: ["hrms", "invoice-automation", "workflow-automation"],
  },
  {
    id: "booking-management",
    order: "08",
    slug: "booking-management",
    name: "Appointment & Booking Management",
    shortName: "Appointment & Booking",
    category: "Operations",
    group: "Financial & Administrative Systems",
    domainTags: ["Scheduling", "Service Operations"],
    status: "solution_concept",
    statusNote: "Solution category",
    featured: false,
    iconKey: "calendar",
    previewType: "booking",
    shortDescription:
      "Coordinate availability, appointment scheduling, staff assignment, confirmations, reschedules, and booking history.",
    purpose:
      "Manage bookings, scheduling, availability, and customer appointment workflows.",
    businessChallenge:
      "Managing client appointments over phone calls and separate calendars invites double bookings, manual confirmation work, missed reminders, and zero structured view of slot utilization.",
    challengePoints: [
      "Scheduling conflicts and double-booked slots",
      "Manual booking confirmations and rescheduling back-and-forth",
      "Missed appointments due to inconsistent reminders",
      "No centralized record of customer booking history",
    ],
    solutionOverview:
      "StackDrove designs structured scheduling portals that reflect real staff availability, capture booking requests cleanly, automate confirmations and reminders, and track appointment outcomes.",
    targetUsers: [
      "Consultants",
      "Clinics & administration",
      "Training organizations",
      "Service businesses",
    ],
    coreModules: [
      "Availability Rules",
      "Appointment Calendar",
      "Booking Records",
      "Notification Workflows",
      "Staff Assignment",
      "Booking Analytics",
    ],
    features: [
      "Structured appointment scheduling interface",
      "Team and resource availability management",
      "Centralized booking records and client notes",
      "Automated confirmation notifications",
      "Controlled rescheduling and cancellation flows",
      "Staff or consultant assignment rules",
      "Complete appointment history per client",
      "Slot utilization and booking summaries",
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Availability configured",
        description:
          "Working hours, service durations, buffers, and staff calendars are defined.",
      },
      {
        step: 2,
        title: "Appointment booked",
        description:
          "Clients or coordinators reserve open slots without conflicts.",
      },
      {
        step: 3,
        title: "Confirmation dispatched",
        description:
          "Instant confirmation and pre-session reminders reduce no-shows.",
      },
      {
        step: 4,
        title: "Reschedule or complete",
        description:
          "Changes release slots automatically; completed sessions update client history.",
      },
      {
        step: 5,
        title: "Utilization reviewed",
        description:
          "Service leads monitor booking volume, cancellations, and demand patterns.",
      },
    ],
    supportedIntegrations: [
      "Calendar sync workflows",
      "Email & WhatsApp confirmation reminders",
      "CRM contact linking",
      "MIS booking summaries",
    ],
    businessValue: [
      "Prevents double-booking and manual coordination errors",
      "Reduces repetitive confirmation and reminder tasks",
      "Creates structured client appointment history",
      "Improves clarity around staff capacity",
    ],
    systemCapabilities: [
      "Conflict-free slot rules",
      "Automated reminder triggers",
      "Staff-level scheduling views",
      "Status tracking logs",
    ],
    relatedSlugs: ["crm", "customer-communication", "workflow-automation"],
  },
  {
    id: "mis-dashboard",
    order: "09",
    slug: "mis-dashboard",
    name: "MIS & Management Intelligence Dashboard",
    shortName: "MIS & Intelligence",
    category: "Intelligence",
    group: "Business Intelligence & Automation Systems",
    domainTags: ["Management Reporting", "Business Intelligence"],
    status: "implemented",
    statusNote: "Implemented capability",
    featured: true,
    iconKey: "bar-chart",
    previewType: "mis",
    shortDescription:
      "Convert fragmented operational records into centralized management dashboards, KPI views, and automated executive reports.",
    purpose:
      "Convert operational data into meaningful management information for monitoring business performance and supporting decisions.",
    businessChallenge:
      "Founders and department heads routinely wait days for manual spreadsheet consolidations—resulting in decisions based on outdated snapshots, inconsistent definitions across teams, and blind spots in daily execution.",
    challengePoints: [
      "Decisions driven by outdated, manually compiled reports",
      "Data trapped across multiple spreadsheets and disconnected tools",
      "Inconsistent KPI definitions between departments",
      "Significant staff time lost preparing weekly and monthly MIS packs",
    ],
    solutionOverview:
      "StackDrove consolidates clean operational inputs into structured MIS dashboards and automated reporting views—giving leadership consistent KPI visibility across sales, operations, HR, and finance without manual compilation.",
    targetUsers: [
      "CEOs and founders",
      "Business owners",
      "Department heads",
      "Operations managers",
    ],
    coreModules: [
      "Executive Overview",
      "KPI Tracker",
      "Department Views",
      "Trend Analysis",
      "Data Consolidation",
      "Automated Reports",
    ],
    features: [
      "Centralized management intelligence dashboard",
      "Structured KPI definitions and live monitoring",
      "Department-wise operational scorecards",
      "Exception and pending-item monitoring",
      "Operational summaries across time windows",
      "Historical trend and comparison analysis",
      "Multi-source data consolidation workflows",
      "Automated periodic report generation",
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Metrics defined",
        description:
          "Key operational questions and standardized KPI formulas are agreed with leadership.",
      },
      {
        step: 2,
        title: "Data sources connected",
        description:
          "Inputs from business systems, databases, or validated sheets feed a structured model.",
      },
      {
        step: 3,
        title: "Validation & consolidation",
        description:
          "Duplicate or malformed records are flagged before entering executive views.",
      },
      {
        step: 4,
        title: "Dashboards published",
        description:
          "Role-scoped views present clear summaries, drill-downs, and exception highlights.",
      },
      {
        step: 5,
        title: "Automated briefings",
        description:
          "Scheduled snapshots deliver concise summaries directly to decision makers.",
      },
    ],
    supportedIntegrations: [
      "CRM, HRMS & Task system databases",
      "Invoice & operational registers",
      "Google Sheets / Excel ingestion",
      "Automated email digest delivery",
    ],
    businessValue: [
      "Faster, evidence-based operational visibility",
      "Eliminates repetitive manual spreadsheet consolidation",
      "Aligned KPI language across leadership and teams",
      "Early detection of bottlenecks before they compound",
    ],
    systemCapabilities: [
      "Role-based executive views",
      "Filterable date & team scopes",
      "Data validation checks",
      "Scheduled export snapshots",
    ],
    relatedSlugs: ["dme", "crm", "invoice-automation"],
  },
  {
    id: "workflow-automation",
    order: "10",
    slug: "workflow-automation",
    name: "Workflow & Approval Automation",
    shortName: "Workflow Automation",
    category: "Automation",
    group: "Business Intelligence & Automation Systems",
    domainTags: ["Process Automation", "Operational Workflows"],
    status: "implemented",
    statusNote: "Implemented capability",
    featured: true,
    iconKey: "workflow",
    previewType: "workflow",
    shortDescription:
      "Connect cross-functional business steps into rule-based automated workflows covering approvals, triggers, notifications, and escalations.",
    purpose:
      "Connect business activities into structured workflows that execute automatically based on defined business rules.",
    businessChallenge:
      "Growing teams bleed hours on manual handoffs—forwarding emails for approvals, copying data between tools, sending routine status reminders, and losing visibility into where a request is stuck.",
    challengePoints: [
      "Manual handoffs between sales, ops, HR, and finance",
      "Approval bottlenecks sitting unaddressed in inboxes",
      "Repetitive copy-paste updates across disconnected tools",
      "No audit trail showing who approved what and when",
    ],
    solutionOverview:
      "After mapping and simplifying the underlying process first, StackDrove engineers deterministic automation pipelines—connecting triggers, conditional routing, approvals, multi-channel notifications, and audit logs.",
    targetUsers: [
      "Operations teams",
      "HR teams",
      "Finance teams",
      "Sales teams",
      "Management",
    ],
    coreModules: [
      "Trigger Engine",
      "Conditional Routing",
      "Approval Chains",
      "Notification Connectors",
      "Escalation Rules",
      "Execution Audit Log",
    ],
    features: [
      "Automated task creation from operational events",
      "Single and multi-level approval routing",
      "Conditional branching based on business rules",
      "Automated email notification dispatches",
      "WhatsApp alert and status notifications",
      "Status-based cross-system triggers",
      "Time-based escalation workflows",
      "Complete process tracking and audit history",
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Process mapped & simplified",
        description:
          "Redundant steps are removed before any automation rule is engineered.",
      },
      {
        step: 2,
        title: "Trigger event fires",
        description:
          "A form submission, status update, due date, or schedule initiates the workflow.",
      },
      {
        step: 3,
        title: "Rules evaluate conditions",
        description:
          "Logic checks category, amount, department, or priority to select the right path.",
      },
      {
        step: 4,
        title: "Actions & approvals execute",
        description:
          "Tasks are created, approvals routed, and email/WhatsApp notifications dispatched.",
      },
      {
        step: 5,
        title: "Audit log & monitoring",
        description:
          "Every run, decision, and error is logged for traceability and continuous refinement.",
      },
    ],
    supportedIntegrations: [
      "Webhooks & REST APIs",
      "Email & Google Workspace",
      "WhatsApp Cloud API",
      "Databases, CRMs & spreadsheets",
    ],
    businessValue: [
      "Consistent execution of repeatable operational rules",
      "Faster cross-departmental handoffs and approvals",
      "Fewer manual transcription errors",
      "Full traceability over workflow decisions",
    ],
    systemCapabilities: [
      "Conditional logic engine",
      "Failure handling & retries",
      "Execution audit trails",
      "Role-based approval authority",
    ],
    relatedSlugs: ["customer-communication", "invoice-automation", "task-management"],
  },
  {
    id: "customer-communication",
    order: "11",
    slug: "customer-communication",
    name: "Customer Communication & Engagement Automation",
    shortName: "Customer Communication",
    category: "Automation",
    group: "Business Intelligence & Automation Systems",
    domainTags: ["Communication", "Customer Operations"],
    status: "implemented",
    statusNote: "Implemented capability",
    featured: true,
    iconKey: "message-square",
    previewType: "comms",
    shortDescription:
      "Standardize customer outreach and lifecycle updates via official WhatsApp Cloud API templates, automated emails, and delivery tracking.",
    purpose:
      "Structure customer communication through automated messaging, scheduled notifications, and centralized communication workflows.",
    businessChallenge:
      "Teams repeatedly type the same welcome messages, reminders, follow-ups, and service updates manually across personal WhatsApp accounts and inboxes—creating inconsistent messaging and zero delivery visibility.",
    challengePoints: [
      "Repetitive manual customer messaging consuming staff hours",
      "Inconsistent tone, timing, and follow-up discipline",
      "No centralized record of sent notifications or delivery state",
      "Unsegmented broadcast efforts that miss context",
    ],
    solutionOverview:
      "StackDrove engineers structured communication pipelines using official WhatsApp Cloud API templates and automated email workflows—triggered directly from business events and segmented customer records.",
    targetUsers: [
      "Sales teams",
      "Customer support teams",
      "Marketing operations",
      "Service teams",
    ],
    coreModules: [
      "WhatsApp Cloud API",
      "Email Automation",
      "Template Registry",
      "Audience Segments",
      "Trigger Workflows",
      "Delivery Tracking",
    ],
    features: [
      "Official WhatsApp Cloud API integration",
      "Approved template message management",
      "Automated email notification sequences",
      "Scheduled communication dispatches",
      "Customer segmentation and targeting rules",
      "Event- and status-triggered notifications",
      "Message delivery and status tracking",
      "Centralized communication workflow logs",
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Audience & templates set",
        description:
          "Official message templates and customer segments are organized and verified.",
      },
      {
        step: 2,
        title: "Event or schedule triggers",
        description:
          "New leads, pending invoices, bookings, or scheduled campaigns initiate outreach.",
      },
      {
        step: 3,
        title: "Messages dispatched",
        description:
          "Personalized parameters populate templates via official API channels.",
      },
      {
        step: 4,
        title: "Delivery tracked",
        description:
          "Sent, delivered, read, and failed statuses are captured cleanly in the log.",
      },
      {
        step: 5,
        title: "Workflow follow-through",
        description:
          "Teams focus on real customer replies rather than repetitive routine reminders.",
      },
    ],
    supportedIntegrations: [
      "Meta WhatsApp Cloud API",
      "SMTP / Resend / Google Workspace",
      "CRM & Invoice registers",
      "Webhook event triggers",
    ],
    businessValue: [
      "Consistent, professional customer messaging at scale",
      "Reduced manual typing of routine updates and reminders",
      "Centralized audit visibility into delivery outcomes",
      "Compliant use of official messaging APIs",
    ],
    systemCapabilities: [
      "Template approval tracking",
      "Segment-based routing",
      "Delivery status logs",
      "Opt-in / preference handling",
    ],
    relatedSlugs: ["crm", "invoice-automation", "workflow-automation"],
  },
  {
    id: "dme",
    order: "12",
    slug: "dme",
    name: "Data Management Executive (DME)",
    shortName: "DME (Data Mgmt)",
    category: "Intelligence",
    group: "Business Intelligence & Automation Systems",
    domainTags: ["Data Operations", "Data Management"],
    status: "solution_concept",
    statusNote: "Dedicated solution concept",
    featured: false,
    iconKey: "database",
    previewType: "dme",
    shortDescription:
      "Establish structured master data workflows, validation checks, quality monitoring, and dependable reporting exports across operations.",
    purpose:
      "Establish structured data management workflows that improve data consistency, accessibility, and operational reporting.",
    businessChallenge:
      "Even well-meaning teams struggle when master records contain duplicates, missing fields, inconsistent naming, and manual copy-paste merges—undermining trust in every downstream management report.",
    challengePoints: [
      "Duplicate and conflicting master records across sheets",
      "Unvalidated manual data entry causing reporting errors",
      "Time-consuming manual data consolidation before reviews",
      "Weak access controls over sensitive operational datasets",
    ],
    solutionOverview:
      "Positioned as a dedicated StackDrove solution concept, DME formalizes how business data is entered, validated, maintained, governed, and exported—building a clean operational data foundation that MIS dashboards and automation can rely on.",
    targetUsers: [
      "Data management teams",
      "MIS executives",
      "Operations teams",
      "Management",
    ],
    coreModules: [
      "Master Data Registry",
      "Validation Rules",
      "Data Quality Monitor",
      "Record Maintenance",
      "Reporting & Exports",
      "Access Controls",
    ],
    features: [
      "Centralized structured data records",
      "Controlled data entry and update forms",
      "Master data management standards",
      "Automated field and format validation",
      "Data quality and completeness monitoring",
      "Record deduplication and maintenance workflows",
      "Standardized reporting and clean data exports",
      "Role-based data access and edit controls",
    ],
    workflowSteps: [
      {
        step: 1,
        title: "Data standards defined",
        description:
          "Required fields, formats, naming conventions, and ownership rules are established.",
      },
      {
        step: 2,
        title: "Controlled capture",
        description:
          "Data enters through validated forms or structured import templates rather than ad-hoc edits.",
      },
      {
        step: 3,
        title: "Quality checks execute",
        description:
          "Missing values, formatting mismatches, and potential duplicates are surfaced for review.",
      },
      {
        step: 4,
        title: "Governed maintenance",
        description:
          "Authorized executives resolve exceptions and maintain authoritative master records.",
      },
      {
        step: 5,
        title: "Trusted reporting feeds",
        description:
          "Clean datasets power MIS dashboards, automated workflows, and operational exports.",
      },
    ],
    supportedIntegrations: [
      "Structured CSV / Excel templates",
      "MIS & Business Intelligence dashboards",
      "CRM & operational systems",
      "Role-based database backends",
    ],
    businessValue: [
      "Higher confidence in operational and management reporting",
      "Reduced rework caused by duplicates and missing entries",
      "Clear governance over who can modify master data",
      "Clean foundation for future automation and analytics",
    ],
    systemCapabilities: [
      "Field-level validation rules",
      "Change history & ownership",
      "Completeness indicators",
      "Controlled export permissions",
    ],
    relatedSlugs: ["mis-dashboard", "workflow-automation", "crm"],
  },
];

export function getSystemBySlug(slug: string): SystemItem | undefined {
  return SYSTEMS_CATALOGUE.find((item) => item.slug === slug);
}

export function getRelatedSystems(slugs: string[]): SystemItem[] {
  return slugs
    .map((slug) => getSystemBySlug(slug))
    .filter((item): item is SystemItem => Boolean(item));
}

export function getFeaturedSystems(): SystemItem[] {
  return SYSTEMS_CATALOGUE.filter((item) => item.featured);
}
