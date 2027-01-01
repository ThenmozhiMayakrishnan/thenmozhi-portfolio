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

export const workFilters = [
  "All",
  "AI",
  "SaaS",
  "Automation",
  "Mobile",
  "Payments",
] as const;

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
    id: "ad-scheduler",
    filter: "Automation",
    number: "02",
    type: "Automation / Marketing ops",
    title: "Cross-channel ad scheduling",
    summary:
      "A workflow that lets a client create one ad, connect media accounts, and schedule delivery while the system posts to each account.",
    problem:
      "Publishing the same campaign across several media accounts meant repeating setup and posting by hand for every destination.",
    approach:
      "Built a scheduling flow at TapClicks: create the ad once, connect the target accounts, choose when it should go live, and let the system handle posting.",
    outcome:
      "Campaign publishing became a scheduled, multi-account process instead of repeated manual work in each media account.",
    tags: ["Scheduling", "Media APIs", "Automation", "SaaS"],
    links: [
      {
        href: "https://www.tapclicks.com",
        label: "TapClicks",
      },
    ],
  },
  {
    id: "reporting",
    filter: "SaaS",
    number: "03",
    type: "SaaS / Reporting",
    title: "Marketing reporting platform",
    summary:
      "Agency reporting software that pulls marketing data into dashboards, with microservices and AWS Lambda behind the product.",
    problem:
      "Agencies needed reliable reporting across advertising and analytics sources without assembling each client report by hand.",
    approach:
      "Worked on ReportGarden’s reporting product with Ruby on Rails, React, PHP, and PostgreSQL, and built microservices and Lambda functions for platform workloads.",
    outcome:
      "A more service-oriented reporting platform that could fetch, process, and present marketing performance data for client reporting.",
    tags: ["Ruby on Rails", "React", "PHP", "PostgreSQL", "AWS Lambda"],
    links: [
      {
        href: "https://app.reportgarden.com",
        label: "ReportGarden",
      },
    ],
  },
  {
    id: "saas",
    filter: "SaaS",
    number: "04",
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
    number: "05",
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
    links: [
      {
        href: "https://play.google.com/store/apps/details?id=com.vkvtech.twined",
        label: "Play Store",
      },
    ],
  },
  {
    id: "give2give",
    filter: "Mobile",
    number: "06",
    type: "Mobile / Rewards",
    title: "Give2Give",
    summary:
      "A mobile app for free giveaways of new products, offering free samples to users who play and earn rewards.",
    problem:
      "People looking to try new products needed a simple way to receive free samples through a mobile experience.",
    approach:
      "Built Give2Give as a mobile app where users play, earn rewards, and claim free samples from product giveaways.",
    outcome:
      "A mobile giveaway product that connects new-product samples with play-and-earn rewards.",
    tags: ["Mobile", "Rewards", "Giveaways"],
  },
  {
    id: "billing",
    filter: "Payments",
    number: "07",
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
  "Analytics",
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
    id: "ad-scheduler",
    category: "Integrations",
    title: "Cross-channel ad scheduling",
    summary:
      "Create one ad, connect media accounts, schedule it, and let the system post.",
    details:
      "At TapClicks, built automation so a client could create an ad once, connect destination media accounts, and schedule delivery. The system then posted the ad to the connected accounts.",
    stack: ["Scheduling", "Media APIs", "Automation"],
  },
  {
    id: "microservices",
    category: "Platform",
    title: "Microservices and AWS Lambda",
    summary:
      "Service-oriented and serverless workloads for a marketing reporting platform.",
    details:
      "At ReportGarden, worked on microservices and AWS Lambda so reporting workloads could be split into smaller services and event-driven functions.",
    stack: ["Microservices", "AWS Lambda", "Ruby on Rails", "PostgreSQL"],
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
      "Built visualisation interfaces with tools such as D3.js, vis.js, Highcharts, Chart.js, and jsPlumb so operational, analytics, and marketing data could be explored in the product.",
    stack: ["D3.js", "vis.js", "jsPlumb", "Highcharts", "Chart.js"],
  },
  {
    id: "decision-apps",
    category: "Analytics",
    title: "Decision-science web applications",
    summary:
      "MEAN and MERN applications with interactive visualisations for analytics work.",
    details:
      "At Mu Sigma, a decision-sciences company, built web applications on MEAN and MERN stacks, using Python, Tornado, MongoDB, and MySQL, and visualising results with D3.js and vis.js.",
    stack: ["MEAN", "MERN", "Python", "Tornado", "D3.js", "vis.js"],
    links: [
      {
        href: "https://www.mu-sigma.com/problem-definition-aops/",
        label: "muAoPS",
      },
      {
        href: "https://www.mu-sigma.com/founders-quirks/muuniverse-a-field-of-context-for-memory-in-complex-organizations/",
        label: "muUniverse",
      },
    ],
  },
] as const;

export const earlierWork = [
  "Decision-science visualisation applications",
  "Marketing reporting dashboards",
  "Machine-learning safety solution",
  "Insurance fraud detection application",
  "Location-aware mobile product",
] as const;

export const skillGroups = [
  {
    title: "Backend engineering",
    description:
      "Laravel, PHP, Ruby on Rails, Node.js, Express, Python, Django, Tornado, REST APIs, and microservices.",
    related: "Reporting services, Lambda workloads, billing workflows, and API integrations.",
  },
  {
    title: "Frontend engineering",
    description:
      "Vue.js, React, TypeScript, Next.js, D3.js, vis.js, jsPlumb, and responsive product interfaces.",
    related: "Product UI, analytics visualisations, and marketing dashboards.",
  },
  {
    title: "Data and systems",
    description:
      "MySQL, PostgreSQL, MongoDB, Redis, pgvector, dbt, caching, and queues.",
    related: "MEAN/MERN data stores, tenant data, retrieval pipelines, and reporting datasets.",
  },
  {
    title: "Cloud and delivery",
    description:
      "AWS, AWS Lambda, Azure, GCP, Docker, Linux, Nginx, CI/CD, and production support.",
    related: "Serverless jobs, deployments, production troubleshooting, and release ownership.",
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
    url: "https://app.clearestate.com",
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
    url: "https://www.tapclicks.com",
    summary:
      "Built product features for TapClicks, a marketing operations platform used by agencies and brands to manage advertising workflows, reporting, and campaign delivery.",
    highlights: [
      "Worked on automation that lets a client create one ad, connect media accounts, and schedule delivery.",
      "The system posted the scheduled ad to the connected accounts, replacing repeated manual publishing.",
      "Translated business requirements into full-stack solutions and supported planning through delivery.",
    ],
  },
  {
    period: "Jun 2017 — Oct 2019",
    role: "Senior Full Stack Developer",
    company: "ReportGarden Technologies",
    url: "https://app.reportgarden.com",
    summary:
      "Led a team of four engineers on ReportGarden, a marketing dashboard and reporting platform that agencies use to connect ad and analytics sources, visualise performance, and automate client reports.",
    highlights: [
      "Built product features with Ruby on Rails, React, PHP, and PostgreSQL.",
      "Worked on microservices and AWS Lambda for reporting-platform workloads.",
      "Delivered APIs, advertising-platform integrations, and visualisation interfaces.",
    ],
  },
  {
    period: "May 2016 — May 2017",
    role: "Product Developer",
    company: "Mu Sigma Business Solutions",
    summary:
      "Developed analytics applications at Mu Sigma, a decision-sciences company that helps enterprises turn data into business decisions through analytics, visualisation, and software.",
    highlights: [
      "Built web applications with MEAN and MERN stacks.",
      "Created interactive visualisations with D3.js, vis.js, and jsPlumb.",
      "Worked with Python, Tornado, MongoDB, MySQL, and AWS services.",
    ],
    links: [
      {
        href: "https://www.mu-sigma.com/problem-definition-aops/",
        label: "muAoPS",
      },
      {
        href: "https://www.mu-sigma.com/founders-quirks/muuniverse-a-field-of-context-for-memory-in-complex-organizations/",
        label: "muUniverse",
      },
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
