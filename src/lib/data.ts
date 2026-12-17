import {
  Boxes,
  Building2,
  Cloud,
  Factory,
  FolderKanban,
  Handshake,
  Headphones,
  History,
  KeyRound,
  Landmark,
  Plug,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  Truck,
  Users,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type Module = {
  id: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  features: string[];
  metrics: { label: string; value: string; trend: string }[];
};

export const modules: Module[] = [
  {
    id: "finance",
    name: "Finance & Accounting",
    icon: Landmark,
    tagline: "Close the books in days, not weeks.",
    description:
      "A double-entry general ledger at the core of everything. Every sale, purchase, payroll run and stock movement posts automatically, so your numbers are always current.",
    features: [
      "General ledger & chart of accounts",
      "Accounts payable & receivable",
      "Bank feeds & auto-reconciliation",
      "Multi-currency & multi-entity consolidation",
      "GST / VAT / sales-tax reporting",
      "Budgets, cost centres & cash-flow forecasts",
    ],
    metrics: [
      { label: "Cash on hand", value: "$1.42M", trend: "+8.1%" },
      { label: "Days to close", value: "3.2", trend: "-61%" },
      { label: "Overdue AR", value: "$38.4K", trend: "-22%" },
    ],
  },
  {
    id: "sales",
    name: "Sales & CRM",
    icon: Handshake,
    tagline: "From first lead to paid invoice, in one flow.",
    description:
      "Track leads, manage pipelines and turn quotes into orders with a click. Pricing, stock availability and credit limits are checked live as you sell.",
    features: [
      "Lead & opportunity pipeline",
      "Quotes, sales orders & invoicing",
      "Price lists, discounts & promotions",
      "Customer credit limits & statements",
      "Self-service customer portal",
      "Email & activity tracking",
    ],
    metrics: [
      { label: "Pipeline value", value: "$2.9M", trend: "+14%" },
      { label: "Win rate", value: "38%", trend: "+5pt" },
      { label: "Quote → order", value: "1.4d", trend: "-40%" },
    ],
  },
  {
    id: "inventory",
    name: "Inventory & Warehouse",
    icon: Boxes,
    tagline: "Know exactly what you have, and where.",
    description:
      "Real-time stock across every warehouse, bin and van. Barcode-driven picking, packing and cycle counts keep inventory accurate without the spreadsheets.",
    features: [
      "Multi-warehouse & bin locations",
      "Batch, lot & serial tracking",
      "FIFO / FEFO / average costing",
      "Reorder points & auto-replenishment",
      "Barcode scanning & mobile picking",
      "Stock transfers & cycle counts",
    ],
    metrics: [
      { label: "Stock accuracy", value: "99.6%", trend: "+3.2pt" },
      { label: "Inventory turns", value: "8.4×", trend: "+1.9×" },
      { label: "Stock-outs", value: "4", trend: "-71%" },
    ],
  },
  {
    id: "procurement",
    name: "Procurement",
    icon: ShoppingCart,
    tagline: "Buy smarter, with every dollar approved.",
    description:
      "Requisitions, approvals and purchase orders flow through rules you define. Three-way matching catches billing errors before they hit your bank.",
    features: [
      "Purchase requisitions & approval chains",
      "Purchase orders & blanket agreements",
      "Supplier management & scorecards",
      "Three-way matching (PO, receipt, bill)",
      "RFQs & supplier price comparison",
      "Landed-cost allocation",
    ],
    metrics: [
      { label: "Spend under PO", value: "94%", trend: "+18pt" },
      { label: "Avg. approval time", value: "3h", trend: "-75%" },
      { label: "Savings YTD", value: "$212K", trend: "+$64K" },
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: Factory,
    tagline: "Plan, build and cost every job precisely.",
    description:
      "Multi-level bills of materials, routings and MRP that plans purchasing and production around real demand. Shop-floor data feeds actual costs back in real time.",
    features: [
      "Multi-level BOMs & routings",
      "Material requirements planning (MRP)",
      "Work orders & production scheduling",
      "Shop-floor terminal & labour tracking",
      "Quality checks & non-conformance",
      "Actual vs. standard job costing",
    ],
    metrics: [
      { label: "OEE", value: "81%", trend: "+9pt" },
      { label: "On-time jobs", value: "96%", trend: "+12pt" },
      { label: "Scrap rate", value: "1.8%", trend: "-0.9pt" },
    ],
  },
  {
    id: "hr",
    name: "HR & Payroll",
    icon: Users,
    tagline: "Your people, paid right and on time.",
    description:
      "Employee records, rosters, leave and timesheets in one place, with payroll that posts straight to the ledger and job costs.",
    features: [
      "Employee profiles & documents",
      "Onboarding & offboarding checklists",
      "Rosters, timesheets & clock-in",
      "Leave requests & balances",
      "Payroll, super / pension & tax filing",
      "Performance reviews & training records",
    ],
    metrics: [
      { label: "Headcount", value: "248", trend: "+12" },
      { label: "Payroll run time", value: "25m", trend: "-85%" },
      { label: "Leave liability", value: "$96K", trend: "-4%" },
    ],
  },
  {
    id: "projects",
    name: "Projects & Job Costing",
    icon: FolderKanban,
    tagline: "Deliver projects on budget, and prove it.",
    description:
      "Plan tasks, log time and expenses, and bill on milestones or time & materials. Live budget-vs-actual on every project and phase.",
    features: [
      "Tasks, Kanban boards & Gantt timelines",
      "Timesheets & expense claims",
      "Budgets, phases & cost codes",
      "Milestone, T&M and progress billing",
      "Resource planning & utilisation",
      "Project profitability reports",
    ],
    metrics: [
      { label: "Active projects", value: "37", trend: "+6" },
      { label: "Utilisation", value: "84%", trend: "+7pt" },
      { label: "Avg. margin", value: "29%", trend: "+4pt" },
    ],
  },
  {
    id: "logistics",
    name: "Logistics & Fleet",
    icon: Truck,
    tagline: "Every load, vehicle and driver, tracked.",
    description:
      "Dispatch jobs, plan routes and capture proof of delivery from the driver app. Vehicle servicing, registrations and fuel are tracked against each asset.",
    features: [
      "Consignments, dispatch & job boards",
      "Route planning & live GPS tracking",
      "Driver app with e-POD & photos",
      "Vehicle maintenance & service schedules",
      "Fuel, tolls & cost-per-km reporting",
      "Freight rating & automatic invoicing",
    ],
    metrics: [
      { label: "On-time delivery", value: "97.3%", trend: "+6pt" },
      { label: "Loads today", value: "412", trend: "+38" },
      { label: "Cost per km", value: "$1.84", trend: "-9%" },
    ],
  },
  {
    id: "pos",
    name: "Point of Sale",
    icon: Store,
    tagline: "Counter, store and online, one stock pool.",
    description:
      "A fast, touch-friendly POS that works offline and syncs instantly with inventory, customers, loyalty and the ledger.",
    features: [
      "Touch POS that works offline",
      "Shared stock with warehouses & web",
      "Loyalty, gift cards & vouchers",
      "Integrated card payments",
      "Shift close & cash reconciliation",
      "E-commerce storefront sync",
    ],
    metrics: [
      { label: "Today’s sales", value: "$18.2K", trend: "+11%" },
      { label: "Avg. basket", value: "$64", trend: "+$7" },
      { label: "Checkout time", value: "21s", trend: "-30%" },
    ],
  },
  {
    id: "assets",
    name: "Asset Management",
    icon: Wrench,
    tagline: "Maximise uptime on everything you own.",
    description:
      "A register of every asset with depreciation, warranties and preventive maintenance schedules that create work orders automatically.",
    features: [
      "Fixed-asset register & depreciation",
      "Preventive maintenance schedules",
      "Maintenance work orders",
      "Warranty & compliance tracking",
      "Meter readings & condition logs",
      "Asset check-in / check-out",
    ],
    metrics: [
      { label: "Asset uptime", value: "98.1%", trend: "+2.4pt" },
      { label: "PMs on schedule", value: "93%", trend: "+15pt" },
      { label: "Book value", value: "$4.7M", trend: "-1.2%" },
    ],
  },
  {
    id: "service",
    name: "Helpdesk & Field Service",
    icon: Headphones,
    tagline: "Resolve issues before customers chase.",
    description:
      "Tickets, SLAs and field-service jobs connected to the customer’s orders, contracts and assets, so your team has the full picture.",
    features: [
      "Omnichannel ticket inbox",
      "SLA policies & escalations",
      "Field-service scheduling & mobile app",
      "Service contracts & warranties",
      "Knowledge base & customer portal",
      "CSAT surveys",
    ],
    metrics: [
      { label: "First response", value: "12m", trend: "-48%" },
      { label: "SLA met", value: "98%", trend: "+6pt" },
      { label: "CSAT", value: "4.8", trend: "+0.4" },
    ],
  },
  {
    id: "analytics",
    name: "Analytics & BI",
    icon: TrendingUp,
    tagline: "Answers in seconds, not month-end.",
    description:
      "Drag-and-drop dashboards and reports across every module, plus an AI assistant that answers questions about your business in plain language.",
    features: [
      "Drag-and-drop dashboards",
      "Cross-module report builder",
      "Scheduled reports by email",
      "KPI alerts & thresholds",
      "Ask ClutchAI in plain English",
      "Export to Excel, PDF & BI tools",
    ],
    metrics: [
      { label: "Dashboards", value: "64", trend: "+9" },
      { label: "Reports run / wk", value: "1.2K", trend: "+23%" },
      { label: "Time to insight", value: "<5s", trend: "real-time" },
    ],
  },
];

export const platformFeatures: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Workflow,
    title: "No-code workflow automation",
    body: "Build approvals, alerts and multi-step automations across modules with a visual builder.",
  },
  {
    icon: Sparkles,
    title: "ClutchAI assistant",
    body: "Draft POs, chase overdue invoices, and query live data by simply asking.",
  },
  {
    icon: ShieldCheck,
    title: "Role-based security",
    body: "Granular permissions down to the field, with SSO, MFA and IP restrictions.",
  },
  {
    icon: History,
    title: "Complete audit trail",
    body: "Every change is logged with who, what and when. Rewind any record in history.",
  },
  {
    icon: Building2,
    title: "Multi-company & currency",
    body: "Run several entities, branches and currencies, with automatic inter-company eliminations.",
  },
  {
    icon: Plug,
    title: "Open API & webhooks",
    body: "REST and GraphQL APIs plus webhooks to connect anything in your stack.",
  },
  {
    icon: Smartphone,
    title: "Mobile apps",
    body: "iOS and Android apps for approvals, picking, timesheets, deliveries and more.",
  },
  {
    icon: Cloud,
    title: "Cloud or self-hosted",
    body: "Fully managed cloud with 99.9% uptime, or deploy in your own environment.",
  },
  {
    icon: KeyRound,
    title: "Customer & supplier portals",
    body: "Give partners secure self-service access to orders, invoices and documents.",
  },
];

export const integrations = [
  "Stripe",
  "Shopify",
  "WooCommerce",
  "Microsoft 365",
  "Google Workspace",
  "Slack",
  "Xero",
  "QuickBooks",
  "Salesforce",
  "HubSpot",
  "DHL",
  "FedEx",
  "Twilio",
  "Zapier",
  "Power BI",
  "Amazon",
];

export type Plan = {
  name: string;
  monthly: number | null;
  blurb: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    monthly: 29,
    blurb: "For small teams replacing spreadsheets and disconnected apps.",
    features: [
      "Finance, Sales & CRM, Inventory",
      "Up to 2 warehouses",
      "Standard reports & dashboards",
      "Email support",
    ],
    cta: "Start free trial",
  },
  {
    name: "Growth",
    monthly: 59,
    blurb: "For scaling businesses that need every module connected.",
    features: [
      "Everything in Starter",
      "All 12 modules",
      "Workflow automation & ClutchAI",
      "Multi-company & multi-currency",
      "API access & integrations",
      "Priority support",
    ],
    cta: "Start free trial",
    featured: true,
  },
  {
    name: "Enterprise",
    monthly: null,
    blurb: "For complex operations with custom requirements.",
    features: [
      "Everything in Growth",
      "Self-hosted or private cloud",
      "SSO, SCIM & advanced security",
      "Dedicated success manager",
      "Custom SLAs & data migration",
    ],
    cta: "Talk to sales",
  },
];

export const faqs = [
  {
    q: "How long does it take to implement ClutchERP?",
    a: "Most small and mid-sized businesses go live in 4–8 weeks. Our onboarding team handles data migration from spreadsheets, accounting packages and legacy ERPs, and we configure the modules you need first so you can roll out in phases.",
  },
  {
    q: "Can I start with a few modules and add more later?",
    a: "Yes. Every module shares the same database, so switching on a new module later is instant. There is no re-integration and no duplicate data entry.",
  },
  {
    q: "Is my data secure?",
    a: "Data is encrypted in transit and at rest, backed up continuously, and protected by role-based access, MFA and a full audit trail. Enterprise customers can choose their hosting region or self-host.",
  },
  {
    q: "Does ClutchERP work with my existing tools?",
    a: "ClutchERP ships with integrations for popular payment, e-commerce, carrier, productivity and accounting tools, and an open REST/GraphQL API with webhooks for everything else.",
  },
  {
    q: "Can I customise fields, forms and workflows?",
    a: "Absolutely. Add custom fields, design document templates, build approval rules and automate processes with the no-code workflow builder. No developer required.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. Try every Growth feature free for 14 days, no credit card required. You can load sample data or import your own.",
  },
];
