// ─── Personal Info ────────────────────────────────────────────────────────────
export const personalInfo = {
  name: "MD Razeena Nishad",
  titles: [
    "AI & Automation Developer",
    "Software Development Engineer",
    "Front-End Developer",
    "Machine Learning Engineer",
    "MLOps Engineer",
    "Python Developer",
  ],
  tagline: "Passionate about building intelligent applications, AI-powered solutions, and reliable software systems.",
  location: "Hyderabad, India",
  email: "mdrazeenanishad16@gmail.com",
  phone: "+91 XXXXX XXXXX",
  linkedin: "https://linkedin.com/in/razeena-nishad",
  github: "https://github.com/Razeena10",
  resume: "#",
};

// ─── Stats ────────────────────────────────────────────────────────────────────
export const stats = [
  { value: "5+",  label: "GitHub Projects",      icon: "FolderOpen" },
  { value: "10+", label: "Technologies",         icon: "Code2"      },
  { value: "1",   label: "Internship",           icon: "Briefcase"  },
  { value: "2+",  label: "Tech Achievements",    icon: "Trophy"     },
];

// ─── Skills ───────────────────────────────────────────────────────────────────
export const skillCategories = [
  {
    category: "Programming",
    icon: "Code2",
    color: "blue",
    skills: [
      { name: "Python",     level: 92 },
      { name: "Java",       level: 78 },
      { name: "JavaScript", level: 85 },
      { name: "SQL",        level: 82 },
    ],
  },
  {
    category: "Frontend",
    icon: "Monitor",
    color: "purple",
    skills: [
      { name: "HTML / CSS", level: 92 },
      { name: "React",      level: 85 },
      { name: "Next.js",    level: 78 },
      { name: "Tailwind",   level: 88 },
    ],
  },
  {
    category: "Backend",
    icon: "Server",
    color: "cyan",
    skills: [
      { name: "Node.js / Express", level: 78 },
      { name: "Flask",             level: 80 },
      { name: "REST APIs",         level: 84 },
    ],
  },
  {
    category: "Database",
    icon: "Database",
    color: "green",
    skills: [
      { name: "MySQL",   level: 82 },
      { name: "MongoDB", level: 76 },
    ],
  },
  {
    category: "AI & MLOps",
    icon: "Brain",
    color: "pink",
    skills: [
      { name: "Machine Learning",  level: 85 },
      { name: "Deep Learning",     level: 72 },
      { name: "MLflow",            level: 80 },
      { name: "Scikit-learn",      level: 85 },
      { name: "Kubeflow Pipelines",level: 70 },
      { name: "Gymnasium / AI Agents", level: 72 },
    ],
  },
  {
    category: "Tools & Cloud",
    icon: "Wrench",
    color: "orange",
    skills: [
      { name: "Git / GitHub",   level: 88 },
      { name: "Docker",         level: 72 },
      { name: "Linux",          level: 76 },
      { name: "AWS (Learning)", level: 55 },
      { name: "Pytest",         level: 80 },
    ],
  },
];

// ─── Experience ───────────────────────────────────────────────────────────────
export const experiences = [
  {
    role: "Data Analyst Intern",
    company: "VOIS & Vodafone Idea Foundation",
    period: "Sep 2025 – Nov 2025",
    type: "Internship",
    color: "blue",
    icon: "BarChart2",
    responsibilities: [
      "Performed data cleaning and preprocessing on large datasets",
      "Built interactive dashboards for business visualization",
      "Developed SQL reports for business insights and decision-making",
      "Contributed to data-driven strategy through analytics",
    ],
  },
  {
    role: "Student Mentor",
    company: "CSIT Department, MLRIT",
    period: "2023 – Present",
    type: "Academic",
    color: "purple",
    icon: "GraduationCap",
    responsibilities: [
      "Guided junior students on academic and project work",
      "Mentored peers in programming and technical skills",
      "Organized and led Micro Project Expo events",
    ],
  },
  {
    role: "Body Member",
    company: "EWB MLRIT Student Chapter",
    period: "2022 – Present",
    type: "Volunteer",
    color: "cyan",
    icon: "Users",
    responsibilities: [
      "Organized regional technical events and workshops",
      "Contributed to SDG (Sustainable Development Goals) projects",
      "Collaborated with cross-functional student teams",
    ],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    title: "ML Agent Pipeline",
    subtitle: "Kubeflow MLOps Orchestration",
    description:
      "A reproducible ML workflow using Kubeflow Pipelines SDK v2. Trains a customer-support agent via imitation learning, runs guardrail safety checks, and auto-generates quality + safety reports. 26 tests, 100% success rate.",
    tech: ["Python", "Kubeflow Pipelines", "Gymnasium", "Scikit-learn", "MLflow", "Pytest", "Docker"],
    category: "MLOps",
    gradient: "from-blue-600 to-cyan-500",
    icon: "GitBranch",
    demo: "#",
    github: "https://github.com/Razeena10/ml-agent-pipeline",
    featured: true,
  },
  {
    id: 2,
    title: "ML Model Tracker",
    subtitle: "Multi-Model Comparison with MLflow",
    description:
      "Production-grade MLOps pipeline comparing Logistic Regression vs Random Forest on breast-cancer data. Full experiment tracking, Model Registry, configurable quality gates, and 112 automated tests.",
    tech: ["Python", "Scikit-learn", "MLflow", "Pandas", "Pytest", "joblib"],
    category: "MLOps",
    gradient: "from-purple-600 to-pink-500",
    icon: "BarChart2",
    demo: "#",
    github: "https://github.com/Razeena10/ml-model-tracker",
    featured: true,
  },
  {
    id: 3,
    title: "SmartRental",
    subtitle: "AI-Driven Property Management Platform",
    description:
      "Full-stack rental platform with AI property-tenant matching, ML rent prediction, GPT-powered chatbot, Razorpay payments, digital agreements, e-signatures, and multi-language support (5 languages).",
    tech: ["Next.js", "Node.js", "MongoDB", "Docker", "Razorpay", "Tailwind CSS", "AI/ML"],
    category: "Full Stack",
    gradient: "from-cyan-600 to-blue-500",
    icon: "Building2",
    demo: "https://smart-rental-eight.vercel.app/",
    github: "https://github.com/Razeena10/Smart_Rental",
    featured: true,
  },
  {
    id: 4,
    title: "Responsible AI Evaluations",
    subtitle: "Fairness & Guardrail Testing",
    description:
      "AI safety evaluation framework implementing guardrail policies, fairness testing, and model evaluation with Pytest. Covers prohibited-action detection, malformed-input handling, and reproducibility.",
    tech: ["Python", "Pytest", "AI Safety", "Fairness Evaluation", "Gymnasium"],
    category: "MLOps",
    gradient: "from-green-600 to-teal-500",
    icon: "ShieldCheck",
    demo: "#",
    github: "https://github.com/Razeena10/responsible-ai-evals",
    featured: false,
  },
  {
    id: 5,
    title: "Model Version Monitor",
    subtitle: "MLflow Model Versioning & Drift Detection",
    description:
      "Automated model versioning and monitoring system built on MLflow. Tracks model drift, compares versions, and raises alerts when model performance degrades below quality thresholds.",
    tech: ["Python", "MLflow", "Scikit-learn", "Pandas", "Pytest"],
    category: "MLOps",
    gradient: "from-yellow-600 to-orange-500",
    icon: "TrendingUp",
    demo: "#",
    github: "https://github.com/Razeena10/model-version-monitor",
    featured: false,
  },
  {
    id: 6,
    title: "Stock Analysis & Visualization",
    subtitle: "LSTM-Based Market Prediction",
    description:
      "Deep learning model for stock market prediction and trend analysis using LSTM networks, with interactive visualizations built on Matplotlib and real-time data processing via Pandas.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "TensorFlow", "LSTM"],
    category: "AI/ML",
    gradient: "from-pink-600 to-rose-500",
    icon: "TrendingUp",
    demo: "#",
    github: "#",
    featured: false,
  },
];

// ─── Achievements ─────────────────────────────────────────────────────────────
export const achievements = [
  {
    title: "Tech Titan Trivia 2025",
    position: "1st Place 🥇",
    description:
      "Won first place in a competitive inter-college technical event covering Quiz, Debugging, and Programming challenges.",
    icon: "Trophy",
    color: "yellow",
    year: "2025",
    event: "Inter-College Technical Fest",
  },
  {
    title: "ESFR 2K24",
    position: "2nd Place 🥈",
    description:
      "Secured second place in the regional technical competition, demonstrating strong problem-solving and technical aptitude.",
    icon: "Medal",
    color: "silver",
    year: "2024",
    event: "Regional Technical Competition",
  },
  {
    title: "GitHub Pull Shark",
    position: "Achievement 🦈",
    description:
      "Earned the GitHub Pull Shark achievement for consistent, high-quality pull request contributions across projects.",
    icon: "Github",
    color: "blue",
    year: "2025",
    event: "GitHub Platform Achievement",
  },
  {
    title: "GitHub YOLO",
    position: "Achievement ⚡",
    description:
      "Earned the GitHub YOLO achievement for bold, impactful contributions and fast-paced development.",
    icon: "Zap",
    color: "cyan",
    year: "2025",
    event: "GitHub Platform Achievement",
  },
];

// ─── Education ────────────────────────────────────────────────────────────────
export const education = [
  {
    degree: "B.Tech – Computer Science & Information Technology",
    institution: "MLR Institute of Technology",
    period: "2022 – 2026",
    score: "CGPA: 8.82",
    icon: "GraduationCap",
    color: "blue",
    description:
      "Specializing in Software Development, AI/ML, and Data Analytics. Active student mentor and EWB member with consistent academic excellence.",
  },
  {
    degree: "Intermediate (MPC)",
    institution: "Bhagyaradhi Junior College",
    period: "2020 – 2022",
    score: "98.5%",
    icon: "BookOpen",
    color: "purple",
    description:
      "Achieved outstanding academic performance in Mathematics, Physics, and Chemistry.",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "IDPL High School",
    period: "2019 – 2020",
    score: "CGPA: 10",
    icon: "School",
    color: "cyan",
    description:
      "Completed secondary education with a perfect CGPA, demonstrating academic excellence.",
  },
];

// ─── Certifications ───────────────────────────────────────────────────────────
export const certifications = [
  {
    title: "TCS Soft Skills Program",
    issuer: "Tata Consultancy Services (TCS)",
    description:
      "Completed professional development program covering communication, leadership, teamwork, and workplace skills.",
    icon: "Award",
    color: "blue",
    year: "2024",
  },
  {
    title: "Cambridge English Upskill Course",
    issuer: "Cambridge University Press",
    description:
      "Advanced English language proficiency certification focusing on professional communication and business English.",
    icon: "Globe",
    color: "purple",
    year: "2024",
  },
  {
    title: "JALA Academy – AI & Automation",
    issuer: "JALA Academy",
    description:
      "Intensive training in AI engineering, automation workflows, MLOps, responsible AI, and AI agent development.",
    icon: "Brain",
    color: "cyan",
    year: "2025",
  },
];

// ─── Nav Links ────────────────────────────────────────────────────────────────
export const navLinks = [
  { label: "Home",           href: "#hero"           },
  { label: "About",          href: "#about"          },
  { label: "Skills",         href: "#skills"         },
  { label: "Experience",     href: "#experience"     },
  { label: "Projects",       href: "#projects"       },
  { label: "Achievements",   href: "#achievements"   },
  { label: "Education",      href: "#education"      },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact",        href: "#contact"        },
];
