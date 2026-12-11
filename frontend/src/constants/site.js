// Public site origin, used for canonical URLs, the sitemap and social previews.
// Set NEXT_PUBLIC_SITE_URL in production (e.g. https://www.vectova.in) — no trailing slash.
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.vectova.in").replace(/\/+$/, "");

export const SITE_CONFIG = {
  name: "Vectova",
  url: SITE_URL,
  locale: "en_IN",
  // Search-friendly default title for the home page (kept under ~60 characters).
  seoTitle: "Vectova — AI Automation, Web, Mobile & Cloud Development",
  seoDescription:
    "Vectova builds AI agents, workflow automation, websites, web apps, iOS & Android apps, and cloud infrastructure for businesses in India and worldwide.",
  keywords: [
    "AI automation company",
    "AI agent development",
    "chatbot development",
    "voice AI agents",
    "workflow automation",
    "website development company",
    "web application development",
    "SaaS development",
    "mobile app development company",
    "iOS and Android app development",
    "cloud services",
    "DevOps consulting",
    "AWS GCP Azure cloud migration",
    "software development company India",
    "Vectova",
  ],
  tagline: "Build Smarter. Scale Faster.",
  description:
    "We build AI agents, automation workflows, websites, mobile apps, and cloud infrastructure that help businesses work smarter and scale faster.",
  navItems: [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Services", href: "/#services" },
    { name: "Solutions", href: "/#solutions" },
    { name: "Process", href: "/#process" },
    { name: "FAQ", href: "/#faq" },
    { name: "Contact", href: "/#contact" },
  ],
  corePillars: [
    {
      id: "automate",
      title: "Automate",
      tagline: "AI agents & intelligent workflows",
      description:
        "AI agents, chatbots, voice agents, and workflow automation that take repetitive work off your team's plate.",
    },
    {
      id: "build",
      title: "Build",
      tagline: "Websites, web apps & mobile apps",
      description:
        "Fast business websites, web applications, SaaS platforms, and iOS & Android apps built on clean, maintainable code.",
    },
    {
      id: "scale",
      title: "Scale",
      tagline: "Cloud infrastructure & DevOps",
      description:
        "Cloud setup, migration, CI/CD pipelines, and monitoring on AWS, GCP, or Azure so your systems stay fast and reliable.",
    },
  ],
  services: [
    {
      id: "ai-automation",
      title: "AI & Automation",
      category: "Artificial Intelligence",
      description:
        "AI agents, chatbots, voice agents, workflow automation, AI applications, and business process integrations.",
      capabilities: [
        "AI Agents & Chatbots",
        "Voice Agent Systems",
        "Workflow Automation",
        "AI Applications",
        "Process Integrations",
      ],
      href: "/services#ai-automation",
    },
    {
      id: "web-software",
      title: "Web & Software Development",
      category: "Full-Stack Engineering",
      description:
        "Business websites, ecommerce, web applications, SaaS products, custom software, and API integrations.",
      capabilities: [
        "Custom Business Websites",
        "E-commerce Platforms",
        "SaaS & Web Applications",
        "Custom Software",
        "API Integrations",
      ],
      href: "/services#web-software",
    },
    {
      id: "mobile-apps",
      title: "Mobile Application Development",
      category: "Mobile Systems",
      description:
        "Android applications, iOS applications, cross-platform development, and backend integrations.",
      capabilities: [
        "iOS Applications",
        "Android Applications",
        "Cross-Platform Systems",
        "Offline Sync & APIs",
        "App Store Deployment",
      ],
      href: "/services#mobile-apps",
    },
    {
      id: "cloud-devops",
      title: "Cloud Services & DevOps",
      category: "Infrastructure & Security",
      description:
        "Cloud setup, migration, deployment, CI/CD pipelines, infrastructure monitoring, and optimization.",
      capabilities: [
        "Cloud Architecture (AWS/GCP)",
        "Zero-Downtime CI/CD",
        "Cloud Migration",
        "Infrastructure Monitoring",
        "Cost Optimization",
      ],
      href: "/services#cloud-devops",
    },
  ],
  solutions: [
    {
      id: "automate-business",
      title: "Automate Your Business",
      summary: "AI agents, chatbots, and automated workflows.",
      description:
        "Eliminate operational bottlenecks and manual overhead with custom AI pipelines, conversational bots, and automatic CRM synchronization.",
      badge: "Efficiency",
      serviceLink: "/services#ai-automation",
    },
    {
      id: "build-product",
      title: "Build Your Digital Product",
      summary: "Websites, web apps, and mobile applications.",
      description:
        "From fast business websites to robust web applications and iOS & Android apps, built with clean, maintainable code.",
      badge: "Engineering",
      serviceLink: "/services#web-software",
    },
    {
      id: "scale-cloud",
      title: "Scale Without Breaking",
      summary: "Cloud setup, migration, CI/CD, and monitoring.",
      description:
        "Move to modern cloud infrastructure on AWS, GCP, or Azure with automated deployments, monitoring, and cost control built in from day one.",
      badge: "Cloud",
      serviceLink: "/services#cloud-devops",
    },
  ],
  whyUs: [
    {
      title: "Connected Capabilities",
      description:
        "AI, software, mobile, and cloud engineering working together under one roof, eliminating disconnected vendors and handoff friction.",
    },
    {
      title: "Solutions That Fit",
      description:
        "Work tailored specifically to your operational requirements, timeline, and commercial goals. No rigid off-the-shelf compromises.",
    },
    {
      title: "Clear Collaboration",
      description:
        "Transparent project scope, direct access to technical leads, proactive sprint updates, and complete architectural clarity.",
    },
    {
      title: "Built for the Long Term",
      description:
        "Production-grade, maintainable engineering and flexible ongoing support arrangements so your digital systems scale smoothly.",
    },
  ],
  expertiseList: [
    "AI Agents & Chatbots",
    "Voice Agents",
    "Workflow Automation",
    "Knowledge Assistants",
    "Business Websites",
    "Web Applications & SaaS",
    "E-commerce Platforms",
    "iOS & Android Apps",
    "API Development",
    "Cloud & DevOps",
  ],
  processSteps: [
    {
      step: "01",
      title: "Discover",
      summary: "Understand the client's goals, audience, requirements, and challenges.",
      description:
        "We begin with a focused discovery session to clarify your core objectives, target users, technical constraints, and definition of success.",
    },
    {
      step: "02",
      title: "Plan",
      summary: "Define the project scope, proposed solution, deliverables, and priorities.",
      description:
        "We map out architectural decisions, deliverables, sprint milestones, and timelines so you have absolute visibility before execution starts.",
    },
    {
      step: "03",
      title: "Create & Build",
      summary: "Design, develop, test, and refine the agreed solution.",
      description:
        "Our cross-functional team designs, codes, tests, and refines your solution using production-quality standards and frequent reviews.",
    },
    {
      step: "04",
      title: "Launch & Improve",
      summary: "Deliver the solution and provide agreed support or optimization.",
      description:
        "We orchestrate a smooth production deployment, verify real-world performance, hand over documentation, and iterate based on real feedback.",
    },
  ],
  faq: [
    {
      question: "What services does Vectova provide?",
      answer:
        "Vectova focuses on four core disciplines: AI & Automation, Web & Software Development, Mobile Application Development, and Cloud Services & DevOps.",
    },
    {
      question: "Can I hire Vectova for a single service?",
      answer:
        "Yes. While many clients benefit from combining our AI, software, and cloud capabilities, you can engage Vectova for a standalone project such as building a website, launching a mobile app, or implementing an AI workflow.",
    },
    {
      question: "Does Vectova work with international clients?",
      answer:
        "Yes. We collaborate with businesses across India and internationally. Our distributed communication workflows, scheduled sync calls, and transparent project management make remote partnership seamless across time zones.",
    },
    {
      question: "How does a project begin?",
      answer:
        "Every engagement begins with an introductory discovery consultation where we discuss your requirements, objectives, and timeline. We then provide a clear project plan and scope proposal before any work begins.",
    },
    {
      question: "Can Vectova provide ongoing support?",
      answer:
        "Yes. Beyond initial delivery and launch, we offer structured maintenance, continuous feature development, cloud monitoring, and performance optimization based on mutual agreement.",
    },
    {
      question: "How can I request a project estimate?",
      answer:
        "You can request an estimate by submitting your project details via our consultation form below or by emailing us directly at contact@vectova.in. Our team typically responds within 24 business hours.",
    },
  ],
  contact: {
    email: "contact@vectova.in",
    supportEmail: "contact@vectova.in",
    address: "Serving clients in India & Internationally",
  },
  colors: {
    background: "#0A0A0A",
    surface: "#111111",
    border: "#262626",
    primary: "#FAFAFA",
    secondary: "#A3A3A3",
    text: "#FAFAFA",
    muted: "#8A8A8A",
  },
};
