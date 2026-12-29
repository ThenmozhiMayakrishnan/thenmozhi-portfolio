export const site = {
  name: "Thenmozhi M K",
  shortName: "Thenmozhi",
  initials: "TM",
  role: "Senior Software Engineer",
  location: "Madurai, India",
  email: "Kumarthenmozhi@gmail.com",
  linkedin: "https://linkedin.com/in/thenmozhi-mayakrishnan-22a960a1/",
  years: "11+",
} as const;

export const navItems = [
  { href: "#work", label: "Work" },
  { href: "#features", label: "Features" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

export const workFilters = ["All", "AI", "SaaS", "Mobile", "Payments"] as const;

export const projects = [
  {
    id: "ai-assistant",
    filter: "AI",
    number: "01",
    type: "AI / Applied AI",
    title: "AI assistant",
    summary:
      "Document-intelligence assistant that combines retrieval-augmented generation with agent workflows.",
    problem:
      "Teams needed a reliable way to search, reason over, and act on large document sets without exposing confidential source material.",
    approach:
      "Designed retrieval pipelines with embeddings and pgvector, then orchestrated multi-step agent workflows for grounded answers and follow-up actions.",
    outcome:
      "A production-minded architecture for document Q&A, retrieval quality, and agent coordination. Public details stay limited to non-confidential concepts.",
    tags: ["Python", "Django", "LangGraph", "PostgreSQL", "pgvector"],
  },
  {
    id: "saas",
    filter: "SaaS",
    number: "02",
    type: "SaaS / Backend",
    title: "Multi-tenant SaaS systems",
    summary:
      "Tenant-aware applications covering sessions, caching, queues, and API integrations.",
    problem:
      "SaaS products needed isolation between customers while remaining fast, observable, and safe under concurrent load.",
    approach:
      "Built tenant-aware services with Redis for caching, sessions, queues, and rate limiting, plus API integrations around the core product.",
    outcome:
      "A repeatable backend pattern for multi-tenant products: clear boundaries, predictable performance, and safer third-party integrations.",
    tags: ["Node.js", "Express", "MongoDB", "Redis", "AWS"],
  },
  {
    id: "twined",
    filter: "Mobile",
    number: "03",
    type: "Mobile / Full stack",
    title: "Twined",
    summary:
      "A mobile product supported by a full-stack application and API layer.",
    problem:
      "The product needed a coherent mobile experience backed by APIs that could support real user flows end to end.",
    approach:
      "Delivered the mobile client alongside backend APIs, keeping data flow, authentication, and product behaviour aligned across layers.",
    outcome:
      "A full-stack case study in shipping a mobile product with the supporting application and API work required to keep it usable in production.",
    tags: ["Flutter", "React", "Node.js", "MongoDB"],
  },
  {
    id: "billing",
    filter: "Payments",
    number: "04",
    type: "Payments / Integration",
    title: "Subscription billing workflows",
    summary:
      "Subscription lifecycle and payment-verification workflows for plan-based products.",
    problem:
      "Paid products needed trustworthy subscription state: plan changes, payment confirmation, and webhook-driven updates.",
    approach:
      "Implemented plan-based subscriptions, payment verification, and webhook handling so billing events stayed consistent with application state.",
    outcome:
      "A clearer billing lifecycle with fewer ambiguous payment states and more reliable subscription changes.",
    tags: ["Node.js", "Razorpay", "Webhooks", "MongoDB"],
  },
] as const;

export const featureFilters = [
  "All",
  "AI",
  "Platform",
  "Integrations",
  "Performance",
] as const;

export const complexFeatures = [
  {
    id: "ai-assistant",
    category: "AI",
    title: "AI assistant",
    summary:
      "A document assistant that retrieves relevant context and uses agent workflows to answer and act.",
    details:
      "Built retrieval pipelines with embeddings and pgvector, then coordinated multi-step agent flows so answers stayed grounded in source documents. The public write-up stays at architecture level.",
    stack: ["Python", "Django", "LangGraph", "pgvector"],
  },
  {
    id: "chatbots",
    category: "AI",
    title: "Chatbots and AI agents",
    summary:
      "Conversational assistants and agents for enterprise product workflows.",
    details:
      "Designed chatbot and agent experiences that sit on top of existing business systems, with careful review of generated output before it reaches users.",
    stack: ["LLM integrations", "Agents", "APIs"],
  },
  {
    id: "safety-ml",
    category: "AI",
    title: "Safety-rule detection",
    summary:
      "Machine-learning work to identify factory safety-rule violations.",
    details:
      "Contributed to a computer-vision and machine-learning solution focused on spotting safety-rule violations in operational settings.",
    stack: ["Python", "Machine learning", "Computer vision"],
  },
  {
    id: "multitenant",
    category: "Platform",
    title: "Multi-tenant architecture",
    summary:
      "Tenant isolation, sessions, and shared platform services for SaaS products.",
    details:
      "Built tenant-aware application layers so customer data, sessions, and configuration stayed separated while the product remained operable as one system.",
    stack: ["Laravel", "Node.js", "MySQL", "MongoDB"],
  },
  {
    id: "redis",
    category: "Platform",
    title: "Caching, queues, and rate limits",
    summary:
      "Redis-backed sessions, caches, queues, and request protection.",
    details:
      "Used Redis for caching, session storage, background queues, and rate limiting so high-traffic paths stayed fast and harder to abuse.",
    stack: ["Redis", "Queues", "Rate limiting"],
  },
  {
    id: "dbt",
    category: "Platform",
    title: "Historical data modelling",
    summary:
      "dbt models that reduced repeated large-volume queries against MySQL.",
    details:
      "Transformed and modelled historical data with dbt so reporting and analysis did not depend on repeatedly scanning large operational tables.",
    stack: ["dbt", "MySQL", "SQL"],
  },
  {
    id: "billing",
    category: "Integrations",
    title: "Subscriptions and payments",
    summary:
      "Plan changes, payment verification, and webhook-driven billing state.",
    details:
      "Implemented subscription lifecycles with Stripe and Razorpay, including payment verification and webhook handling so billing events stayed aligned with product state.",
    stack: ["Stripe", "Razorpay", "Webhooks"],
  },
  {
    id: "hubspot",
    category: "Integrations",
    title: "CRM and third-party APIs",
    summary:
      "HubSpot and other external platforms connected to product workflows.",
    details:
      "Integrated HubSpot APIs and additional third-party services so product events, customer records, and operational workflows stayed in sync.",
    stack: ["HubSpot", "REST APIs", "Twilio"],
  },
  {
    id: "automation",
    category: "Integrations",
    title: "Cross-platform workflow automation",
    summary:
      "Zapier and n8n automations across business tools.",
    details:
      "Automated repetitive cross-platform workflows so operational steps moved between systems without manual handoff.",
    stack: ["Zapier", "n8n", "Webhooks"],
  },
  {
    id: "performance",
    category: "Performance",
    title: "Rendering, API, and query performance",
    summary:
      "Faster pages and services through frontend, API, and database work.",
    details:
      "Improved application performance across frontend rendering, data loading, API behaviour, and query design, then supported the changes in production.",
    stack: ["Vue.js", "Laravel", "MySQL", "APIs"],
  },
  {
    id: "laravel-core",
    category: "Performance",
    title: "Laravel framework customisation",
    summary:
      "Extended Laravel core behaviour for product-specific needs.",
    details:
      "Customised and extended Laravel to fit product workflows, with attention to performance, deployment, and long-term maintainability.",
    stack: ["Laravel", "PHP", "MySQL"],
  },
  {
    id: "visualizations",
    category: "Platform",
    title: "Data visualisation interfaces",
    summary:
      "Interactive charts and reporting views for enterprise products.",
    details:
      "Built visualisation interfaces with tools such as Highcharts, D3.js, and Chart.js so operational and marketing data could be explored in the product.",
    stack: ["Highcharts", "D3.js", "Chart.js"],
  },
] as const;

export const earlierWork = [
  "Machine-learning safety solution",
  "Insurance fraud detection application",
  "Location-aware mobile product",
] as const;

export const skillGroups = [
  {
    title: "Backend engineering",
    description:
      "Laravel, PHP, Node.js, Express, Python, Django, REST APIs, and service design.",
    related: "Multi-tenant services, billing workflows, and API integrations.",
  },
  {
    title: "Frontend engineering",
    description:
      "Vue.js, React, TypeScript, Next.js, and responsive product interfaces.",
    related: "Product UI, rendering performance, and visualization screens.",
  },
  {
    title: "Data and systems",
    description:
      "MySQL, PostgreSQL, MongoDB, Redis, pgvector, dbt, caching, and queues.",
    related: "Tenant data, retrieval pipelines, and historical modelling.",
  },
  {
    title: "Cloud and delivery",
    description:
      "AWS, Azure, GCP, Docker, Linux, Nginx, CI/CD, and production support.",
    related: "Deployments, production troubleshooting, and release ownership.",
  },
  {
    title: "Applied AI",
    description:
      "RAG pipelines, embeddings, LangGraph, LLM integrations, and agent workflows.",
    related: "AI assistant, chatbots, agents, and safety-rule detection.",
  },
  {
    title: "Integrations and quality",
    description:
      "Stripe, Razorpay, HubSpot, Twilio, Playwright, Cypress, and API testing.",
    related: "Payments, CRM sync, automation, and regression coverage.",
  },
] as const;

export const jobs = [
  {
    period: "Mar 2021 — Oct 2026",
    role: "Technical Lead",
    company: "ClearEstate Technologies Inc.",
    summary:
      "Led and contributed to full-stack delivery of enterprise web applications, from requirements through deployment and production support.",
    highlights: [
      "Improved application performance across rendering, data loading, APIs, and queries.",
      "Integrated HubSpot, Stripe, and built chatbots, AI agents, and automated workflows.",
      "Customised Laravel for product needs and owned technical decisions through release.",
    ],
  },
  {
    period: "Oct 2019 — Mar 2021",
    role: "Senior Full Stack Developer",
    company: "TapClicks India",
    summary:
      "Translated business requirements into full-stack solutions and supported planning through delivery milestones.",
    highlights: [
      "Worked across application development, requirements analysis, and solution planning.",
    ],
  },
  {
    period: "Jun 2017 — Oct 2019",
    role: "Senior Full Stack Developer",
    company: "ReportGarden Technologies",
    summary:
      "Led a team of four engineers while building enterprise applications, integrations, and data visualizations.",
    highlights: [
      "Built APIs and connected advertising and marketing platforms.",
      "Delivered cloud-based workflows and visualization interfaces.",
    ],
  },
  {
    period: "May 2016 — May 2017",
    role: "Product Developer",
    company: "Mu Sigma Business Solutions",
    summary:
      "Developed web applications with the MEAN stack and JavaScript visualization technologies.",
    highlights: [
      "Built interactive visualizations and worked with AWS services.",
    ],
  },
  {
    period: "Jun 2015 — May 2016",
    role: "Product Developer",
    company: "AT&T Labs",
    summary:
      "Worked on a machine-learning project for data analysis and application components.",
    highlights: [
      "Used Python, Django, TypeScript, and interactive graph interfaces.",
    ],
  },
] as const;

export const principles = [
  {
    title: "Understand the product",
    text: "Start with the business problem, constraints, and the people who will live with the system.",
  },
  {
    title: "Design for production",
    text: "Choose architecture that can be maintained, observed, and recovered when something fails.",
  },
  {
    title: "Stay close to the code",
    text: "Lead through implementation, review, and the unglamorous work that keeps software reliable.",
  },
] as const;
