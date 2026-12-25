const PROFILE = {
  nickname: "Dominik",
  name: "Dominik Höhr",
  title: "Cloud & DevOps @ CGI",
  tagline: "Souverän • Automatisiert • Skalierbar",
  location: "Paderborn / Remote",
  // availability: "Developing",
  email: { user: "mail", domain: "hoehr", tld: "net" },

  intro:
    "Senior Consultant für Cloud- und DevOps-Engineering mit über fünf Jahren Erfahrung in Architektur, Aufbau und Einführung souveränen Betriebs skalierbarer Plattformen.",

  heroBullets: [
    "End-to-End-Verantwortung für Cloud- und Systemarchitekturen für belastbare Plattform-Standards",
    "Souveräner Betrieb von Cloud- und On-Prem-Umgebungen mit Containerisierung, Automatisierung und klaren Betriebsmodellen",
    "Pragmatischer KI-Einsatz: als Werkzeug für Qualität und Effizienz statt Hype"
  ],

  aboutTitle: "Design. Build. Enable.",
  aboutText:
    "Ich verbinde technische Tiefe und strategisches Verständnis für den Aufbau souveräner und resilienter Cloud-Plattformen. Mein Schwerpunkt liegt im Design, der Implementierung und der nahtlosen Betriebsüberführung komplexer Infrastrukturen in regulierten Umgebungen. Belastbare Plattformen gestalte ich über klar strukturierte Landing Zones und segmentierte Hub-Spoke-Netzwerkarchitekturen. Ich erstelle nicht nur den Infrastructure-as-Code-Stack, sondern entwerfe und etabliere von Beginn an tragfähige Betriebsmodelle und Governance-Leitplanken, damit der Betrieb reibungslos und auditsicher übernehmen können. Durch meinen Software-Engineering-Hintergrund denke ich Plattform, Anwendung und Betrieb ganzheitlich. KI nutze ich dabei pragmatisch als Werkzeug: verantwortungsvoll, nachvollziehbar und mit messbarem Qualitätsgewinn",

  heroSkillsBanner: [
    "Souveräne Cloud",
    "Resiliente Plattformen",
    "Cloud Architektur",
    "Betriebsmodelle & Governance",
    "Software Engineering"
  ],

  services: [
    {
      kicker: "Architecture",
      title: "Souveräne Cloud- & Plattformarchitektur",
      text: "Konzeption resilienter Landing Zones, mandantenfähiger Hub-Spoke-Topologien und Sicherheitsarchitekturen in Multi-Provider- und Hybrid-Szenarien.",
      emphasis: "primary"
    },
    {
      kicker: "Engineering",
      title: "Automatisierung & Platform Delivery",
      text: "Entwicklung reproduzierbarer Plattformen via IaC und standardisierter CI/CD-Pipelines. Pragmatische Beschleunigung durch zielgerichteten Einsatz moderner KI-Toolings.",
      emphasis: "default"
    },
    {
      kicker: "Transition",
      title: "Betriebsmodelle & Handover",
      text: "Design und Einführung belastbarer Betriebsmodelle. Etablierung von Observability-Standards, Betriebsdokumentation und sauberer Überführung.",
      emphasis: "default"
    }
  ],

  social: {
    github: "https://github.com/hrdominik",
    linkedin: "https://www.linkedin.com/in/dominik-hoehr",
    meetup: "https://www.meetup.com/de-DE/members/288437394/",
    blog: "/blog",
    links: "/links",
    tools: "/tools"
  },

  // Linktree
  linktree: {
    business: [
      { label: "LinkedIn", url: "https://www.linkedin.com/in/dominik-hoehr", desc: "Beruflicher Werdegang", icon: "linkedin" },
      { label: "GitHub", url: "https://github.com/hrdominik", desc: "Repos & Projekte", icon: "code" },
      { label: "Meetup", url: "https://www.meetup.com/de-DE/members/288437394/", desc: "Events & Networking", icon: "meetup" },
      { label: "Kontakt", url: "/assets/data/DHR.vcf", desc: "vCard", icon: "phone" },
    ],
    private: [
      { label: "Instagram", url: "https://www.instagram.com/hr.dominik", desc: "", icon: "instagram" },
      { label: "Snapchat", url: "https://www.snapchat.com/add/hrdominik", desc: "", icon: "snapchat" },
      { label: "Discord", url: "https://discord.com/users/thecrackd", desc: "", icon: "discord" },
      { label: "Steam", url: "https://steamcommunity.com/id/thecrackd", desc: "", icon: "steam" },
      { label: "PayPal", url: "https://www.paypal.me/dhoehr", desc: "", icon: "money" },
    ]
  },
  
  // Tools
  tools: [
    { name: "Turnierplan", desc: "Plane Turniere mit mehreren Spielplätzen und passe den Spielplan an dein Turnier an. Direkt im Browser nutzbar.", url: "https://tools.hoehr.net/turnierplan/", tag: "Freizeit", icon: "log", kind: "live", license: "zur freien Nutzung" },
    { name: "Endnotenrechner", desc: "Berechne deine Studienabschlussnote an der Universität Paderborn. Direkt im Browser nutzbar.", url: "https://tools.hoehr.net/endnotenrechner/", tag: "Studium", icon: "pulse", kind: "live", license: "zur freien Nutzung" },
    {
      name: "Fullstack-Template: FastAPI & React",
      desc: "Eine Vorlage für eigene Webanwendungen: FastAPI im Backend, React mit TypeScript und Material UI im Frontend. Mit MariaDB, Keycloak und Docker Compose als Ausgangspunkt zum Anpassen und selbst Hosten.",
      url: "https://github.com/hrdominik/fastapi-react-template",
      tag: "Entwicklung",
      icon: "code",
      kind: "repository",
      license: "GPL-3.0"
    },
    {
      name: "Calendar Meeting Notes (Obsidian-Plugin)",
      desc: "Erstelle Meeting-Notizen aus lokalen Kalenderterminen direkt in Obsidian – mit Vorlagen und Projektzuordnung. Für macOS 14+ mit Apple Silicon. Quellcode und Hinweise zur manuellen Installation auf GitHub.",
      url: "https://github.com/hrdominik/obsidian-plugin-calendar-meeting-notes",
      tag: "Produktivität",
      icon: "log",
      kind: "repository",
      license: "AGPL-3.0"
    },
  ],

  // Blog posts
  blog: {
    posts: [
      {
        slug: "stop-wrapping-every-rest-api-in-mcp",
        title: "Stop Wrapping Every REST API in MCP: Pragmatic Integration Beats Protocol Hype",
        category: "technical",
        categoryLabel: "Technical",
        date: "2026-12-20",
        readTime: "7 min",
        tags: ["MCP", "REST API", "AI Agents", "Architecture", "CLI", "Integration"],
        excerpt: "Wrapping a clean REST API 1:1 in an MCP server rarely solves an integration problem—it duplicates interfaces, bloats context windows, and adds security overhead. Where REST, CLIs, and A2A beat MCP, and the few cases where MCP actually earns its keep."
      },
      {
        slug: "landing-zones-and-sovereignty-azure-aws-stackit",
        title: "Landing Zones and Cloud Sovereignty: Comparing Azure, AWS, and STACKIT in Practice",
        category: "technical",
        categoryLabel: "Technical",
        date: "2026-11-23",
        readTime: "11 min",
        tags: ["Cloud Architecture", "Landing Zone", "Sovereignty", "Azure", "AWS", "STACKIT", "DevOps"],
        excerpt: "Platform, Application, and Sovereign Landing Zones mean different things across Azure, AWS, and STACKIT. A practical comparison of their IaC philosophies, operational trade-offs, and why digital sovereignty is never a binary checkbox."
      },
      {
        slug: "ai-agents-are-great-integration-is-hard",
        title: "AI Agents Are Great. Integration Is Hard.",
        category: "technical",
        categoryLabel: "Technical",
        date: "2026-09-22",
        readTime: "8 min",
        tags: ["AI Agents", "Architecture", "Enterprise", "Context Engineering", "Integration"],
        excerpt: "Showcases optimize for maximum agent autonomy. Enterprise AI must optimize for controlled integration. Why moving from impressive personal demos to dependable enterprise delivery is an architectural context problem, not a model benchmark race."
      },
      {
        slug: "ai-automation-is-not-a-personality",
        title: "Stop Automating Everything with AI: Sometimes You Should Just Write the Software",
        category: "thoughts",
        categoryLabel: "Business & Thoughts",
        date: "2026-09-16",
        readTime: "8 min",
        tags: ["AI", "Automation", "Software Engineering", "Vibecoding", "Architecture"],
        excerpt: "AI is accessible to everyone, but not every workflow needs an AI runtime. Define the problem first, then choose between a model, a script, or a combination of both."
      },
      {
        slug: "secondbrain-obsidian-ai",
        title: "Building a Sovereign Second Brain: Local AI, Pure Markdown, and Zero Vector DB Hype",
        category: "technical",
        categoryLabel: "Technical",
        date: "2026-09-01",
        readTime: "10 min",
        tags: ["Second Brain", "Obsidian", "Local AI", "Hermes", "Ollama", "Whisper", "Architecture"],
        excerpt: "Knowledge management fails when it turns into maintenance debt. Here is how I built a local-first, Markdown-based Second Brain on macOS with Ollama, Whisper, and Hermes cron automations—without vector DBs or cloud dependencies."
      },
      {
        slug: "consulting-networking-between-billability-and-afterwork",
        title: "Networking in consulting: somewhere between billability and after-work beer",
        category: "thoughts",
        categoryLabel: "Business & Thoughts",
        date: "2026-05-15",
        readTime: "4 min",
        tags: ["Consulting", "Career", "Networking", "Community"],
        excerpt: "Networking gets useful when it stops being performance art and becomes honest exchange about trends, careers, client reality, and good work."
      },
      {
        slug: "corporate-career-without-starbucks-ai-app",
        title: "Not everyone is building the next AI app from a Starbucks table",
        category: "thoughts",
        categoryLabel: "Business & Thoughts",
        date: "2026-05-06",
        readTime: "4 min",
        tags: ["Career", "Consulting", "Corporate", "Delivery"],
        excerpt: "Most meaningful work is less cinematic than startup folklore suggests. Sometimes impact looks like better platforms, clearer delivery, and fewer 2 a.m. incidents."
      },
      {
        slug: "homesetup-between-optimism-and-souvereignity",
        title: "Home lab or just expensive self-hosted optimism?",
        category: "thoughts",
        categoryLabel: "Business & Thoughts",
        date: "2026-04-30",
        readTime: "4 min",
        tags: ["Home Lab", "Sovereignty", "Privacy", "Operations"],
        excerpt: "Between Raspberry Pi minimalism and full self-hosting ambition lies the real question: not what can be hosted at home, but what should be."
      },
      {
        slug: "ai-workflow-pack-orchestrating-copilot",
        title: "Orchestrating Copilot: a repo-ready .github Workflow Pack for Enterprise AI Delivery",
        category: "technical",
        categoryLabel: "Technical",
        date: "2026-01-26",
        readTime: "7 min",
        tags: ["AI", "GitHub Copilot", "VS Code", "Enterprise", "Governance", "Delivery"],
        excerpt: "AI creates real value long before autonomy: through intentional orchestration under human control. This post introduces a repo-ready .github workflow pack that makes Copilot usage predictable, traceable, and enterprise-friendly—without pretending there’s one universal right way."
      },
      {
        slug: "docker-fights-database",
        title: "Docker compose and database connections",
        category: "technical",
        categoryLabel: "Technical",
        date: "2025-07-10",
        readTime: "7 min",
        tags: ["Docker", "DevOps", "Tips"],
        excerpt:
          "Ever had an Problem with docker compose and connection your app with the database?",
      }
    ]
  },

  skills: {
    technical: [
      {
        group: "Souveräne Cloud & Infrastruktur",
        icon: "cloud",
        items: [
          { name: "Microsoft Azure", icon: "cloud", accent: true },
          { name: "StackIT", icon: "cloud", accent: true },
          { name: "Azure Arc", icon: "cloud" },
          { name: "Amazon Web Services", icon: "cloud" },
          { name: "Kubernetes & Container Runtimes", icon: "k8s" }
        ]
      },
      {
        group: "Plattformbetrieb & Resilienz",
        icon: "gear",
        items: [
          { name: "Well Architected: Landing Zones & Hub-Spoke", icon: "api", accent: true },
          { name: "Netzwerksegmentierung & Hybrid Connectivity", icon: "shield" },
          { name: "Identity & Access Management", icon: "lock" },
          { name: "Linux Enterprise (RHEL, Debian)", icon: "server" }
        ]
      },
      {
        group: "Automation & Delivery",
        icon: "shield",
        items: [
          { name: "Terraform / Infrastructure as Code", icon: "terraform", accent: true },
          { name: "GitLab CI & Azure DevOps", icon: "pipeline", accent: true },
          { name: "Monitoring, Logging, Observability", icon: "pulse" },
          { name: "GitOps & Pipeline-Sicherheit", icon: "shield" }
        ]
      },
      {
        group: "Software Engineering",
        icon: "api",
        items: [
          { name: "Python (Automation & Cloud Tooling)", icon: "python", accent: true },
          { name: "API Design & REST Services", icon: "api" },
          { name: "SQL & Data Persistence", icon: "db" }
        ]
      }
    ],

    professional: [
      {
        group: "Architektur & Konzeption",
        icon: "cloud",
        items: [
          { name: "Souveränität, Resilienz & Vendor Independence", icon: "shield", accent: true },
          { name: "Enterprise Cloud- & Plattform-Architektur", icon: "cloud", accent: true },
          { name: "Landing Zone Blueprints & Security Baselines", icon: "api" },
          { name: "Entwurf von Betriebsmodellen & Transition-Konzepte", icon: "user" }
        ]
      },
      {
        group: "Transformation & Delivery",
        icon: "code",
        items: [
          { name: "Agile Delivery (SCRUM)", icon: "pipeline", accent: true },
          { name: "Projekt- und Risikomanagement", icon: "log" },
          { name: "Stakeholder- & Schnittstellenmanagement", icon: "user" }
        ]
      },
      {
        group: "Governance & Verantwortung",
        icon: "shield",
        items: [
          { name: "Regulierte Umgebungen", icon: "shield", accent: true },
          { name: "Kostenkontrolle & Transparenz", icon: "log" },
          { name: "Dokumentation & Nachvollziehbarkeit", icon: "code" }
        ]
      },
      {
        group: "KI in der Praxis",
        icon: "gear",
        items: [
          { name: "Copilot & Claude in Platform Engineering", icon: "pulse", accent: true },
          { name: "KI Governance", icon: "shield" }
        ]
      },
    ]
  },

  cv: [
    {
      type: "work",
      role: "Senior Consultant | Cloud- und DevOps-Engineer",
      org: "CGI",
      start: "2024-12",
      end: null,
      summary: "Verantwortung für Architektur, Aufbau und die operative Überführung souveräner und resilienter Cloud- und Plattformlösungen in regulierten Umgebungen mit Fokus auf Sicherheit, Skalierbarkeit und operativer Belastbarkeit. Inklusive Konzeption von Landing-Zone- und Hub-Spoke-Architekturen, Stabilisierung von Betriebsmodellen für Managed Services (Cloud & On-Prem) sowie technischer Beratung und Umsetzung in Azure, StackIT, Azure Arc, IAM und CI/CD-/IaC-Automatisierung.",
      highlights: [
        "Senior Consultant, Fokus auf souveräne Cloud- und Plattformarchitekturen (seit 2026)",
        "Lead Consultant, Fokus auf Entwicklung und Umsetzung von Cloud- und DevOps-Architekturen (2024–2026)"
      ]
    },
    {
      type: "volunteer",
      role: "Vorstandmitglied",
      org: "Verein der BuFaK WiWi e.V.",
      start: "2023-05",
      end: "2026-05",
      summary: "Mitglied im Vereinsvorstand zur Unterstützung der Kontinuität und Durchführung der Bundesfachschaften Konferenzen."
    },
    {
      type: "education",
      role: "M.Sc. Wirtschaftsinformatik",
      org: "Universität Paderborn",
      start: "2018-10",
      end: "2025-11",
      summary: "Bachelor und Master Wirtschaftsinformatik an der Universität Paderborn.",
      highlights: [
        "Bachelor of Science Wirtschaftsinformatik (2018–2022)",
        "Master of Science Wirtschaftsinformatik (2022-2025)"
      ]
    },
    {
      type: "volunteer",
      role: "Vereins- & Vorstandsmitglied",
      org: "Hochschulgruppe Wirtschaftsinformatik Paderborn e.V.",
      start: "2019-10",
      end: "2025-11",
      summary: "Langjähriges Engagement in der Fachschaft und Hochschulgruppe Wirtschaftsinformatik.",
      highlights: [
        "Hochschulgruppe Wirtschaftsinformatik Paderborn e.V. (seit 2019)",
        "Mitglied im Vereinsvorstand der Hochschulgruppe (2023–2025)",
        "Aktives Mitglied im Fachschaftsrat Wirtschaftsinformatik (2019-2025)"
      ]
    },
    {
      type: "volunteer",
      role: "Gewähltes Mitglied in universitären Gremien",
      org: "Universität Paderborn",
      start: "2021-10",
      end: "2025-10",
      summary: "Kontinuierliche ehrenamtliche Mitwirkung in universitären Gremien und Vertretungen.",
      highlights: [
        "Kommission für Angelegenheiten des IMT und Studierendenparlament (2024–2025)",
        "Kommission für Angelegenheiten des IMT, Fakultätsrat der Fakultät Wirtschaftswissenschaften, Fachschaftsvertretung Wirtschaftswissenschaften, Prüfungsausschuss Wirtschaftsinformatik (2022–2024)",
        "Haushaltsausschuss des Studierendenparlaments (Stellv. Vorsitz), Kommission für Angelegenheiten des IMT, Prüfungsausschuss Wirtschaftsinformatik (2021–2022)"
      ]
    },
    {
      type: "work",
      role: "Geschäftsführung, IT & Events",
      org: "LOOK IN! GbR",
      start: "2022-01",
      end: "2025-08",
      summary: "Verantwortung für Events, Geschäftsführung und IT-Infrastruktur der Firmenkontaktmesse LOOK IN!",
      highlights: [
        "Ressortleitung IT, zuständig für die Sicherstellung der IT-Infrastruktur und Support (2024-2025)",
        "Geschäftsführung, verantwortlich für die Durchführung der Firmenkontaktmesse (2023-2024)",
        "Ressortleitung Events, zuständig für die Organisation von Events rund um die Firmenkontaktmesse (2022-2023)"
      ]
    },
    {
      type: "work",
      role: "IT-Consultant & Full-Stack-Entwickler",
      org: "Beckmann & Partner Consult",
      start: "2020-08",
      end: "2024-11",
      summary: "Full-Stack-Entwicklung und IT-Projektmanagement. Konzeption und Umsetzung interner IT-Projekte sowie Architekturdesign und Entwicklung von RESTful Webservices. Konzeption und Umsetzung der AWS-Cloud-Architektur einschließlich automatisierter Bereitstellung und Betrieb der selbst entwickelten Anwendungen."
    },
    {
      type: "work",
      role: "Referent für Kultur & IT",
      org: "Allgemeiner Studierendenausschuss der Universität Paderborn",
      start: "2022-10",
      end: "2024-10",
      summary: "Zwei aufeinanderfolgende Referate für Kultur sowie IT beim AStA der Universität Paderborn.",
      highlights: [
        "Referent für IT, Konzeptionierung und Koordination der IT-Infrastruktur des AStA und der Aktivenschaft; Wartung, Entwicklung und Prozessoptimierung; Verantwortung von 3 Mitarbeitern (2023-2024)",
        "Referent für Kultur, Gestaltung der Kultur an und um den Campus für die Studierenden der Universität Paderborn; Unterstützung der Aktivenschaft (2022-2023)",
      ]
    },
    {
      type: "volunteer",
      role: "Teilnahme an Python Sprints & Community Events",
      org: "Python Sprints, Düsseldorf (PyDDF)",
      summary: "Teilnahme an Python Sprints in Düsseldorf (PyDDF) sowie weiteren Community-Events und MeetUps"
    }
  ]
};
