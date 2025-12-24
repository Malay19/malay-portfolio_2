export type Link = { label: string; href: string };
export type Metric = { label: string; value: string };
export type Project = {
  title: string;
  subtitle: string;
  tags: string[];
  impact: Metric[];
  what: string[];
  tech: string[];
  links?: Link[];
};
export type Role = {
  org: string;
  title: string;
  when: string;
  where: string;
  bullets: string[];
};

export const profile = {
  name: "Malay Patel",
  location: "College Park, Maryland",
  headline:
    "Business Analytics + Data. Built for real stakeholders — the kind who ask “so what?”",
  subheadline:
    "MS Business Analytics (UMD Smith). Ex–Data Analytics Intern @ Roche & HorizonCore. I blend strong technical execution with people-facing clarity.",
  quickFacts: [
    "F-1 (CPT/OPT eligible)",
    "Comfortable in Python / SQL / Tableau / Power BI",
    "Strong in stakeholder comms + “make it usable” delivery",
    "Based in College Park, MD (open to global roles)",
  ],
  personalityLine:
    "I like clean dashboards, clear narratives, and tiny “delight” touches — like an easter‑egg cat that shows up when you linger.",
  links: [
    { label: "Email", href: "mailto:mpatel01@umd.edu" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/malaypatel21" },
    { label: "GitHub", href: "https://github.com/" }, // TODO: replace with your actual GitHub URL
  ] as Link[],
  primaryFocus: [
    "Business Analyst / Business Analytics",
    "Analytics + Relationship / Stakeholder-facing roles",
    "Data storytelling & BI",
  ],
  skills: {
    "Analytics & BI": ["Tableau", "Power BI", "Excel (DAX / advanced)", "SQL (MySQL / Oracle)", "Dashboards & KPI design"],
    "Data & Modeling": ["Python", "R", "Forecasting", "Predictive modeling", "Segmentation / cohort analysis", "Hyperparameter tuning"],
    "ML / AI": ["TensorFlow / Keras", "NLP (SpaCy / NLTK)", "Explainability (SHAP / LIME)", "Model evaluation & calibration"],
    "Cloud / Big Data": ["AWS (Athena, SageMaker)", "PySpark / Spark", "Automation pipelines"],
    "Working style": ["Fast iterations", "Executive-ready writeups", "Client / stakeholder collaboration"],
  } as Record<string, string[]>,
  timeline: [
    {
      org: "Universitas 21",
      title: "Project Intern",
      when: "Dec 2025 – Present",
      where: "Maryland, USA",
      bullets: [
        "Project-focused work across teams; building structured deliverables and analysis.",
      ],
    },
    {
      org: "Smith Master Student Association (UMD Smith)",
      title: "Executive Vice President of Operations",
      when: "Nov 2025 – Present",
      where: "College Park, MD",
      bullets: [
        "Run operations and execution for student org initiatives; build systems that keep teams moving.",
      ],
    },
    {
      org: "HorizonCore InfoSoft Pvt. Ltd.",
      title: "Data Analyst / Analytics Intern",
      when: "Jan 2024 – Jul 2024",
      where: "Remote / India",
      bullets: [
        "Built Tableau/Power BI dashboards for sales, customer engagement, and marketing ROI.",
        "Automated recurring reporting with SQL + Python, cutting prep time and speeding decisions.",
        "Built forecasting models (~90% accuracy) to help reduce excess stock and improve procurement.",
        "Ran segmentation analysis to surface loyalty-driven repeat purchase patterns.",
      ],
    },
    {
      org: "Roche",
      title: "Data Analyst / Analytics Intern (Portfolio Support)",
      when: "Sep 2023 – Nov 2023",
      where: "Chennai, India",
      bullets: [
        "Streamlined extraction across Athena/Excel/SQL; reduced manual effort and improved planning speed.",
        "Productionized automation to remove most manual workflow steps (20+ hours/week saved).",
        "Built access impact summary tabs with brand-specific insights (e.g., Ocrevus, Hemlibra).",
      ],
    },
    {
      org: "Team AutoZ (VIT)",
      title: "Team Manager",
      when: "Sep 2021 – Oct 2022",
      where: "Vellore, India",
      bullets: [
        "Led ops + sponsorships; funded projects and enabled competition logistics.",
        "Contributed to autonomous vehicle AI work and system integration.",
      ],
    },
  ] as Role[],

  // Projects: mix of resume projects + your coursework projects (edit freely)
  projects: [
    {
      title: "SympAI — Intelligent Symptom Analysis",
      subtitle: "AI-assisted symptom-to-disease prediction with explainability",
      tags: ["Healthcare", "ML", "Explainability", "Product thinking"],
      impact: [
        { label: "Diagnostic accuracy", value: "94.6%" },
        { label: "Outcome", value: "Early detection insights + clinician-friendly UI" },
      ],
      what: [
        "Designed and deployed a disease prediction tool using sequence models and transformers.",
        "Used SHAP + LIME to explain predictions and build trust with non-technical users.",
        "Packaged as an interactive app (Streamlit) oriented to real workflows.",
      ],
      tech: ["Python", "BiLSTM", "Transformers", "SHAP", "LIME", "Streamlit"],
      links: [
        { label: "Case notes", href: "#projects" },
      ],
    },
    {
      title: "WMATA Ridership & Safety Analytics",
      subtitle: "Business-facing KPIs + insights tying ridership patterns to incidents",
      tags: ["BI", "SQL", "Storytelling", "Stakeholders"],
      impact: [
        { label: "Deliverable", value: "Dashboards + report-ready insights" },
      ],
      what: [
        "Built a data model (ERD/star schema) and defined KPIs for operational visibility.",
        "Produced visuals and concise narratives aimed at decision-makers.",
      ],
      tech: ["SQL", "Python", "Tableau/Power BI", "Data modeling"],
    },
    {
      title: "FAANG Financial Drivers (2015–2024)",
      subtitle: "Understanding *how* business models generate ROE (not just ranking firms)",
      tags: ["Finance analytics", "Hypothesis testing", "Visualization"],
      impact: [
        { label: "Approach", value: "Driver decomposition + benchmark testing" },
      ],
      what: [
        "Explored relationships between margin, efficiency, leverage, and structure across firms.",
        "Built clean visuals and explained results in human language (exec-friendly).",
      ],
      tech: ["R", "Python", "Data viz", "Stat testing"],
    },
  ] as Project[],

  testimonials: [
    // Add real quotes when you have them
    {
      quote:
        "Malay consistently turned messy requirements into clean, stakeholder-ready insights.",
      who: "Teammate / collaborator",
      where: "Project work",
    },
  ],

  education: [
    {
      school: "University of Maryland — Robert H. Smith School of Business",
      degree: "MS in Business Analytics",
      when: "Expected Dec 2026",
      highlights: [
        "Executive VP — SMSA",
        "Relevant: Data Models & Decisions, Python data processing, Database design",
      ],
    },
    {
      school: "Vellore Institute of Technology (VIT)",
      degree: "B.Tech, Computer Science and Engineering (GPA 3.32)",
      when: "Mar 2025",
      highlights: [
        "Relevant: ML, AI, DBMS, Probability & Statistics",
        "Clubs: Bulls and Bears Club; Dream Merchants Club",
      ],
    },
    {
      school: "DPS Modern Indian School, Doha",
      degree: "High School Diploma (Science)",
      when: "2013 – 2021",
      highlights: [],
    },
  ],

  // Optional: keep this as a manual list (LinkedIn doesn't have a simple public feed).
  latestPosts: [
    {
      title: "What I learned building dashboards people actually use",
      date: "2025",
      link: "https://www.linkedin.com/in/malaypatel21",
      snippet: "Clean visuals are nice. Clear decisions are better. Here’s how I design for the ‘so what?’ moment.",
    },
  ],
};
