// CSE PathFinder — Prototype v0.1 Wireframe Data Layer
// Covers 6 broad CSE fields, 3-layer starter assessment, and basic 8-semester roadmap lists.

const BROAD_FIELDS = [
  {
    id: "ai-ml",
    name: "AI & Intelligent Systems",
    summary: "Build systems that learn from data, recognize patterns, process language/vision, and make automated predictions.",
    subfields: [
      "Core ML & Predictive Modeling",
      "Generative AI & LLM Applications",
      "Computer Vision & Edge AI"
    ],
    coreSkills: ["Python", "Linear Algebra & Probability", "NumPy & Pandas", "Scikit-Learn", "PyTorch", "Model Evaluation"],
    roadmap: [
      "Sem 1: Programming Fundamentals (Python/C++), Git/GitHub, Linear Algebra basics",
      "Sem 2: Core Data Structures & Algorithms (DSA), Probability & Statistics, Pandas/NumPy",
      "Sem 3: Classical Machine Learning (Regression, Trees, Clustering), Feature Engineering",
      "Sem 4: Deep Learning Foundations, Neural Networks, PyTorch, Computer Vision basics",
      "Sem 5: NLP, Transformers, LLM/RAG Pipelines, Mini AI Project",
      "Sem 6: Model Deployment (FastAPI, Docker), MLOps fundamentals, Internship Prep",
      "Sem 7: Advanced DSA + ML System Design, Capstone AI Project, Placement / GATE Prep",
      "Sem 8: Industry Internship / Research Thesis & Technical Portfolio Polish"
    ]
  },
  {
    id: "data-science",
    name: "Data & Analytics",
    summary: "Extract actionable insights from raw datasets using SQL, statistics, data pipelines, and visual dashboards.",
    subfields: [
      "Data Analytics & Business Intelligence",
      "Applied Data Science",
      "Data Engineering"
    ],
    coreSkills: ["SQL (PostgreSQL)", "Python & Pandas", "Statistics & Hypothesis Testing", "Excel / PowerBI / Tableau", "ETL Pipelines"],
    roadmap: [
      "Sem 1: Programming Basics (Python), Spreadsheets, Descriptive Statistics",
      "Sem 2: Core DSA Basics, SQL Mastery (Joins, Window Functions), Data Cleaning",
      "Sem 3: Data Visualization (PowerBI/Tableau), Inferential Statistics & A/B Testing",
      "Sem 4: Predictive Analytics, Time-Series Forecasting, Applied ML with Scikit-Learn",
      "Sem 5: Data Engineering Basics (ETL Pipelines, Data Warehousing, Web Scraping)",
      "Sem 6: Product Analytics Metrics, Interactive Data Apps (Streamlit), Big Data intro",
      "Sem 7: Business Case Studies, Advanced SQL Sprints, Placement / GATE DA Prep",
      "Sem 8: Analytics Internship & End-to-End Portfolio Case Studies"
    ]
  },
  {
    id: "software-eng",
    name: "Software & Product Engineering",
    summary: "Design, architect, and ship complete web applications, user interfaces, APIs, and scalable databases.",
    subfields: [
      "Frontend & UI Engineering",
      "Backend & APIs",
      "Full-Stack Product Engineering"
    ],
    coreSkills: ["HTML/CSS/Tailwind", "JavaScript / TypeScript", "React / Next.js", "Node.js & REST APIs", "PostgreSQL", "System Design"],
    roadmap: [
      "Sem 1: HTML5, CSS3, JavaScript Fundamentals, Programming Logic & Git",
      "Sem 2: Core DSA (Arrays, Strings, Linked Lists, Stacks), React.js & Tailwind CSS",
      "Sem 3: Backend Engineering (Node.js/Express), Relational Databases (PostgreSQL), Auth",
      "Sem 4: Full-Stack Frameworks (Next.js), TypeScript, ORM & Deployed Web Project",
      "Sem 5: Real-Time Systems (WebSockets), Caching (Redis), Automated Testing",
      "Sem 6: System Design Fundamentals, Docker, CI/CD & Cloud Deployment",
      "Sem 7: Advanced DSA (Trees, Graphs, DP), Low-Level & High-Level Design, Placements",
      "Sem 8: Software Engineering Internship / Capstone Product Launch"
    ]
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity & Digital Trust",
    summary: "Protect networks, audit web applications, monitor security logs, and uncover vulnerabilities before attackers do.",
    subfields: [
      "Defensive Security / SOC",
      "Application & Cloud Security",
      "Offensive Security / Penetration Testing"
    ],
    coreSkills: ["Linux & Bash Scripting", "Computer Networks (TCP/IP)", "Wireshark", "OWASP Top 10", "Burp Suite", "SIEM Log Analysis"],
    roadmap: [
      "Sem 1: Linux Command Line, Bash Scripting, C/Python Basics, OS Fundamentals",
      "Sem 2: Computer Networks (OSI/TCP-IP, DNS, HTTP), Wireshark Packet Analysis, Core DSA",
      "Sem 3: Web Application Security (OWASP Top 10: SQLi, XSS, CSRF), Burp Suite",
      "Sem 4: Cryptography Basics, Vulnerability Scanning (Nmap), Ethical Hacking Labs",
      "Sem 5: Defensive Security & SOC Operations, SIEM Monitoring, Incident Response",
      "Sem 6: Cloud Security (IAM, Containers), DevSecOps Pipelines",
      "Sem 7: CTF Competitions, Certification Prep (Security+/eJPT), Security Interviews",
      "Sem 8: Security Analyst / AppSec Internship & Vulnerability Audit Capstone"
    ]
  },
  {
    id: "cloud-devops",
    name: "Cloud, DevOps & Reliability",
    summary: "Automate infrastructure, containerize software, manage cloud servers, and keep production apps online 24/7.",
    subfields: [
      "Cloud Engineering",
      "DevOps & Automation",
      "Site Reliability Engineering (SRE)"
    ],
    coreSkills: ["Linux Administration", "Docker & Containers", "CI/CD (GitHub Actions)", "AWS / GCP Core", "Kubernetes", "Terraform"],
    roadmap: [
      "Sem 1: Linux Administration, Terminal Automation (Bash), Git Branching Internals",
      "Sem 2: Networking, Reverse Proxies (Nginx), Python Automation Scripting, Core DSA",
      "Sem 3: Containerization with Docker, Docker Compose, Basic Backend Architecture",
      "Sem 4: CI/CD Pipelines (GitHub Actions), Cloud Fundamentals (AWS EC2, S3, IAM, VPC)",
      "Sem 5: Infrastructure as Code (Terraform), Kubernetes Core Concepts",
      "Sem 6: Observability & Monitoring (Prometheus, Grafana), Logging & Auto-Scaling",
      "Sem 7: High-Availability System Design, Cloud Certification Prep, DevOps Placements",
      "Sem 8: DevOps / SRE Internship & Production Infrastructure Capstone"
    ]
  },
  {
    id: "emerging-tech",
    name: "Human-Centred & Emerging Tech",
    summary: "Design intuitive user interfaces, build cross-platform mobile apps, or integrate software with embedded hardware & IoT.",
    subfields: [
      "UI/UX & Product Design",
      "Mobile & Cross-Platform Development",
      "IoT, Embedded Systems & Robotics"
    ],
    coreSkills: ["UI/UX Wireframing (Figma)", "Flutter / React Native", "C/C++ Microcontrollers", "Sensor Integration", "User Research"],
    roadmap: [
      "Sem 1: Programming Fundamentals (C/C++ or JS), Design Thinking & Logic Basics",
      "Sem 2: Core DSA, Intro to UI/UX (Figma) OR Mobile/Hardware Prototyping Basics",
      "Sem 3: Specialized Track Foundations (Flutter/React Native OR Arduino/ESP32 OR UX Research)",
      "Sem 4: Interactive Prototype Project (Mobile App / Smart IoT Prototype / Design System)",
      "Sem 5: Backend/Cloud Integration, API Consumption, Usability Testing",
      "Sem 6: Performance Optimization, Hardware-Software / Cross-Platform Deployment",
      "Sem 7: Portfolio Case Studies, Hackathon / Expo Showcase, Placement / Startup Prep",
      "Sem 8: Industry Internship / Product Engineering Capstone"
    ]
  }
];

// Basic 3-Layer Starter Assessment for Prototype v0.1 (12 questions)
// Layer 1: Interest & Work Style (5 Qs)
// Layer 2: Zero-to-One Baseline Readiness (4 Qs - does NOT penalize field recommendations)
// Layer 3: Basic Focus Alignment (3 Qs - full Try-Before-You-Choose scenarios arrive in v1.0)
const ASSESSMENT_QUESTIONS = [
  // LAYER 1: PERSONAL INTERESTS & WORK STYLE (Zero Technical Jargon)
  {
    id: 1,
    layer: 1,
    layerName: "Layer 1: Personal Interests & Work Style",
    question: "When an app, gadget, or system stops working unexpectedly, what is your first instinct?",
    options: [
      { label: "Look for patterns in what happened before it broke so I can predict future issues.", scores: { "ai-ml": 3, "data-science": 2 } },
      { label: "Inspect the interface and features to quickly fix the user experience.", scores: { "software-eng": 3, "emerging-tech": 2 } },
      { label: "Check whether someone misused a loophole or broke a rule in the system.", scores: { "cybersecurity": 4 } },
      { label: "Automate a backup or setup so it never goes offline again.", scores: { "cloud-devops": 4 } }
    ]
  },
  {
    id: 2,
    layer: 1,
    layerName: "Layer 1: Personal Interests & Work Style",
    question: "Which everyday activity sounds most naturally enjoyable to you?",
    options: [
      { label: "Organizing messy numbers, budgets, or stats into clean charts to spot trends.", scores: { "data-science": 4, "ai-ml": 1 } },
      { label: "Sketching layouts, apps, or physical gadgets that people can interact with daily.", scores: { "emerging-tech": 3, "software-eng": 3 } },
      { label: "Solving detective puzzles, riddles, or finding hidden flaws in games/rules.", scores: { "cybersecurity": 4 } },
      { label: "Experimenting with smart automation that learns from examples over time.", scores: { "ai-ml": 4 } }
    ]
  },
  {
    id: 3,
    layer: 1,
    layerName: "Layer 1: Personal Interests & Work Style",
    question: "How do you feel about mathematics, logic, and statistical reasoning?",
    options: [
      { label: "I enjoy math and probability, especially when it powers intelligent predictions.", scores: { "ai-ml": 4, "data-science": 3 } },
      { label: "I like practical numbers, comparisons, and charts more than abstract equations.", scores: { "data-science": 4, "software-eng": 1 } },
      { label: "I prefer step-by-step logical building over heavy math formulas.", scores: { "software-eng": 3, "cloud-devops": 3, "cybersecurity": 2 } },
      { label: "I prefer visual design, user empathy, or hands-on hardware tinkering.", scores: { "emerging-tech": 4, "software-eng": 2 } }
    ]
  },
  {
    id: 4,
    layer: 1,
    layerName: "Layer 1: Personal Interests & Work Style",
    question: "What kind of project result would make you proudest to show your friends?",
    options: [
      { label: "A working website or mobile product that hundreds of students actually use.", scores: { "software-eng": 4, "emerging-tech": 2 } },
      { label: "An intelligent system that recognizes objects, answers questions, or predicts results.", scores: { "ai-ml": 4 } },
      { label: "A security report showing how I caught and patched hidden vulnerabilities.", scores: { "cybersecurity": 4 } },
      { label: "A system running smoothly on cloud servers handling massive traffic automatically.", scores: { "cloud-devops": 4 } }
    ]
  },
  {
    id: 5,
    layer: 1,
    layerName: "Layer 1: Personal Interests & Work Style",
    question: "Which working style matches you best?",
    options: [
      { label: "Researching, experimenting, and iterating until accuracy improves.", scores: { "ai-ml": 3, "data-science": 3 } },
      { label: "Building visible features rapidly and shipping products to users.", scores: { "software-eng": 4, "emerging-tech": 2 } },
      { label: "Working behind the scenes on terminals, infrastructure, networks, and reliability.", scores: { "cloud-devops": 3, "cybersecurity": 3 } },
      { label: "Combining creativity, user psychology, or hardware prototyping.", scores: { "emerging-tech": 4 } }
    ]
  },

  // LAYER 2: ZERO-TO-ONE ACADEMIC READINESS CHECK (Measures starting point ONLY)
  {
    id: 6,
    layer: 2,
    layerName: "Layer 2: Starting-Point Check (No Penalties)",
    question: "What is your current experience with writing computer code (Python, C, C++, or JavaScript)?",
    options: [
      { label: "I am starting from complete zero / I haven't coded yet.", readiness: 0 },
      { label: "I know basic variables, loops, and if-else statements.", readiness: 1 },
      { label: "I can build small programs, functions, and basic data structures.", readiness: 2 },
      { label: "I have already built working apps, scripts, or projects.", readiness: 3 }
    ]
  },
  {
    id: 7,
    layer: 2,
    layerName: "Layer 2: Starting-Point Check (No Penalties)",
    question: "How familiar are you with Git/GitHub, Linux terminal commands, or SQL databases?",
    options: [
      { label: "I don't know what these are yet.", readiness: 0 },
      { label: "I have heard of them in class but rarely used them.", readiness: 1 },
      { label: "I can use basic commands or queries with documentation.", readiness: 2 },
      { label: "I use them comfortably in my coursework or projects.", readiness: 3 }
    ]
  },
  {
    id: 8,
    layer: 2,
    layerName: "Layer 2: Starting-Point Check (No Penalties)",
    question: "How comfortable are you with core CS concepts like DSA, Networks, or Databases right now?",
    options: [
      { label: "I don't know yet — I'm in my early semesters.", readiness: 0 },
      { label: "I know definitions and theory, not practical implementation.", readiness: 1 },
      { label: "I practice problems occasionally and understand fundamentals.", readiness: 2 },
      { label: "I actively solve DSA / CS problems and build projects.", readiness: 3 }
    ]
  },
  {
    id: 9,
    layer: 2,
    layerName: "Layer 2: Starting-Point Check (No Penalties)",
    question: "How many hours per week can you realistically dedicate outside university lectures?",
    options: [
      { label: "Under 5 hours / week (Light exploration pace)", readiness: 0, pace: "Foundation-First Pace" },
      { label: "5 to 10 hours / week (Steady semester balance)", readiness: 1, pace: "Balanced Pace" },
      { label: "10+ hours / week (Intensive project & placement pace)", readiness: 2, pace: "Fast-Track Pace" }
    ]
  },

  // LAYER 3: BASIC DOMAIN FOCUS PREFERENCE
  {
    id: 10,
    layer: 3,
    layerName: "Layer 3: Domain Focus Direction",
    question: "If you had to pick one 2-hour campus workshop to attend this weekend, which sounds most interesting?",
    options: [
      { label: "How ChatGPT & Image Recognition Models Actually Work", scores: { "ai-ml": 4 } },
      { label: "Build & Deploy Your First Full-Stack Web App", scores: { "software-eng": 4 } },
      { label: "Analyze 1 Million E-Commerce Orders with SQL & Dashboards", scores: { "data-science": 4 } },
      { label: "Ethical Hacking 101: How Websites Get Hacked & Defended", scores: { "cybersecurity": 4 } },
      { label: "Docker & Cloud: Deploying Apps to AWS Like Industry Teams", scores: { "cloud-devops": 4 } },
      { label: "Design Mobile Apps & Smart Campus IoT Prototypes", scores: { "emerging-tech": 4 } }
    ]
  },
  {
    id: 11,
    layer: 3,
    layerName: "Layer 3: Domain Focus Direction",
    question: "Which type of daily work sounds LEAST boring to you over a 4-year career?",
    options: [
      { label: "Cleaning datasets, running experiments, and evaluating prediction metrics.", scores: { "ai-ml": 3, "data-science": 3 } },
      { label: "Writing UI components, connecting APIs, and refining user workflows.", scores: { "software-eng": 4, "emerging-tech": 2 } },
      { label: "Monitoring network logs, inspecting suspicious traffic, and patching flaws.", scores: { "cybersecurity": 4 } },
      { label: "Configuring servers, automating deployments, and resolving downtime alerts.", scores: { "cloud-devops": 4 } }
    ]
  },
  {
    id: 12,
    layer: 3,
    layerName: "Layer 3: Domain Focus Direction",
    question: "Which university project idea excites you the most?",
    options: [
      { label: "Smart Traffic / Campus Assistant powered by Computer Vision or LLMs", scores: { "ai-ml": 4 } },
      { label: "Campus Grievance, Hostel, or Event Management Web Platform", scores: { "software-eng": 4 } },
      { label: "Student Placement & Attendance Analytics Dashboard", scores: { "data-science": 4 } },
      { label: "Campus Wi-Fi & Web Portal Vulnerability Scanner", scores: { "cybersecurity": 4 } },
      { label: "Auto-Scaling Cloud Lab & Automated CI/CD Pipeline", scores: { "cloud-devops": 4 } },
      { label: "Mobile Companion App or Arduino/ESP32 Smart Campus Hardware", scores: { "emerging-tech": 4 } }
    ]
  }
];
