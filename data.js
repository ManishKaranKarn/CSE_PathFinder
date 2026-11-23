// CSE PathFinder — Prototype v0.2 Functional Data Layer

const BROAD_FIELDS = [
  {
    id: "ai-ml",
    name: "AI & Intelligent Systems",
    accent: "text-purple-300 border-purple-500/40 bg-purple-500/10",
    summary: "Build systems that learn from data, recognize patterns, process language or vision, and assist with predictions.",
    whatYouDo: "Prepare clean datasets, experiment with statistical and neural models, evaluate accuracy/error modes, and package models behind simple APIs.",
    tools: ["Python", "NumPy & Pandas", "Scikit-Learn", "PyTorch", "Git & GitHub"],
    subfields: [
      { name: "Core ML & Predictive Modeling", focus: "Tabular data, regression, classification, trees, feature engineering." },
      { name: "Generative AI & LLM Applications", focus: "Prompting, embeddings, retrieval pipelines, evaluation." },
      { name: "Computer Vision & Edge AI", focus: "Image classification, object detection, video streams." }
    ],
    pros: ["Rapidly evolving area with strong project & research depth", "Connects well with data and backend engineering"],
    cons: ["Requires math & statistics comfort", "Entry-level roles expect concrete project proof rather than certificates alone"],
    semesters: [
      { sem: 1, title: "Programming & Math Basics", items: ["Python syntax, functions, and basic problem solving", "Linear algebra & basic probability concepts", "Git & GitHub fundamentals"] },
      { sem: 2, title: "DSA & Data Handling", items: ["Core Data Structures & Algorithms", "NumPy & Pandas data manipulation", "Descriptive statistics & visualization"] },
      { sem: 3, title: "Classical Machine Learning", items: ["Linear/Logistic regression, decision trees, clustering", "Train/test splits & evaluation metrics", "Build 1 end-to-end tabular ML project"] },
      { sem: 4, title: "Deep Learning Foundations", items: ["Neural networks & backpropagation basics", "PyTorch tensors & training loops", "Intro to CNNs / Computer Vision or NLP"] },
      { sem: 5, title: "Applied AI & LLM Workflows", items: ["Text processing, embeddings & retrieval basics", "Error analysis & model limitations", "Build a domain-focused AI mini-project"] },
      { sem: 6, title: "Serving Models & Internships", items: ["Expose model via simple REST API (e.g., FastAPI)", "Basic containerization (Docker) concepts", "Apply for summer internships & hackathons"] },
      { sem: 7, title: "Capstone & Core CS Prep", items: ["Capstone AI project with documented evaluation", "DSA + OS/DBMS/CN fundamentals for interviews or GATE", "Technical portfolio & resume refinement"] },
      { sem: 8, title: "Internship / Project Completion", items: ["Complete internship or final-year capstone", "Document lessons, trade-offs, and limitations", "Prepare for full-time roles or higher studies"] }
    ]
  },
  {
    id: "data-science",
    name: "Data & Analytics",
    accent: "text-amber-300 border-amber-500/40 bg-amber-500/10",
    summary: "Turn raw records and metrics into clear charts, SQL queries, statistical findings, and repeatable data pipelines.",
    whatYouDo: "Write SQL queries, clean inconsistent tables, test hypotheses or trends, build dashboards, and summarize findings for stakeholders.",
    tools: ["SQL", "Python (Pandas)", "Spreadsheets / BI Tools", "Statistics", "Git"],
    subfields: [
      { name: "Data Analytics & Business Intelligence", focus: "SQL reporting, KPIs, dashboards, stakeholder insights." },
      { name: "Applied Data Science", focus: "Hypothesis testing, forecasting, statistical modeling." },
      { name: "Data Engineering", focus: "Data cleaning, ETL workflows, structured schemas." }
    ],
    pros: ["Clear practical link to business & product decisions", "Strong SQL & data skills help across many tech roles"],
    cons: ["Significant time spent cleaning messy or missing data", "Requires clear communication to explain results accurately"],
    semesters: [
      { sem: 1, title: "Foundations & Spreadsheets", items: ["Programming basics (Python) & logic", "Spreadsheets, formulas, and basic charts", "Mean, median, variance, and distributions"] },
      { sem: 2, title: "SQL & Data Cleaning", items: ["SQL joins, aggregations, filtering, and grouping", "Pandas data cleaning & missing-value handling", "Core DSA basics"] },
      { sem: 3, title: "Analytics & Visualization", items: ["Clear dashboard design & metric definitions", "Probability & basic hypothesis testing", "Analyze a real public dataset end-to-end"] },
      { sem: 4, title: "Statistical & Predictive Modeling", items: ["Regression, forecasting, and segmentation basics", "Avoiding common chart & correlation pitfalls", "Build an analytics case-study project"] },
      { sem: 5, title: "Data Pipelines & Warehousing Basics", items: ["Repeatable data extraction & transformation scripts", "Relational vs analytical table design", "Automate a recurring data report"] },
      { sem: 6, title: "Product & Domain Analytics", items: ["Funnel, retention, and cohort analysis concepts", "Interactive data apps or dashboards", "Internship & case-study preparation"] },
      { sem: 7, title: "Capstone & Interview Readiness", items: ["SQL problem practice + core CS/stats revision", "Capstone analytics or pipeline project", "Resume & case-study walkthroughs"] },
      { sem: 8, title: "Internship / Final Project", items: ["Complete analytics/data internship or capstone", "Publish clean notebooks & project summaries", "Transition to entry role or further study"] }
    ]
  },
  {
    id: "software-eng",
    name: "Software & Product Engineering",
    accent: "text-sky-300 border-sky-500/40 bg-sky-500/10",
    summary: "Design, build, and maintain interactive web applications, APIs, and databases that users interact with directly.",
    whatYouDo: "Build UI components, connect frontend flows to backend APIs and databases, fix bugs, write tests, and ship features incrementally.",
    tools: ["HTML / CSS / Tailwind", "JavaScript / TypeScript", "React / Next.js", "Node / Backend + SQL", "Git & GitHub"],
    subfields: [
      { name: "Frontend & UI Engineering", focus: "Interfaces, layouts, state, accessibility, responsiveness." },
      { name: "Backend & APIs", focus: "Server logic, authentication, databases, API design." },
      { name: "Full-Stack Product Engineering", focus: "End-to-end features from UI to database and deployment." }
    ],
    pros: ["Fast visual feedback loop when building projects", "Broad applicability across startups, product firms, and teams"],
    cons: ["Ecosystem tools & frameworks update frequently", "Debugging state, network, and edge-case bugs takes patience"],
    semesters: [
      { sem: 1, title: "Web & Programming Basics", items: ["HTML, CSS layouts, and JavaScript fundamentals", "Programming logic & problem solving", "Git & GitHub version control"] },
      { sem: 2, title: "UI Components & Core DSA", items: ["Component-based UI (e.g., React) & styling", "Core DSA (arrays, strings, recursion, stacks/queues)", "Build a responsive multi-view web app"] },
      { sem: 3, title: "Backend & Databases", items: ["REST APIs, HTTP status codes, and request handling", "Relational database modeling & SQL queries", "Basic authentication & input validation"] },
      { sem: 4, title: "Full-Stack Applications", items: ["Connect frontend state to backend & database", "Error handling, loading states, and clean routing", "Deploy a full-stack project with README"] },
      { sem: 5, title: "Architecture & Reliability", items: ["Modular code structure, caching & pagination concepts", "Testing basics & code quality habits", "Build a collaborative or multi-user feature set"] },
      { sem: 6, title: "System Design Basics & Internships", items: ["Intro to scalable architecture & trade-offs", "Basic deployment & environment configuration", "Apply for software engineering internships"] },
      { sem: 7, title: "Placements & Capstone", items: ["DSA + OS, DBMS, Computer Networks revision", "Capstone software product with live demo", "Mock interviews & technical communication"] },
      { sem: 8, title: "Internship / Capstone Wrap-Up", items: ["Complete SDE internship or capstone project", "Clean up GitHub repositories & documentation", "Finalize career or higher-study step"] }
    ]
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity & Digital Trust",
    accent: "text-emerald-300 border-emerald-500/40 bg-emerald-500/10",
    summary: "Understand how systems and applications are attacked, monitor logs and alerts, and help harden digital infrastructure.",
    whatYouDo: "Inspect network/application behavior, review security logs, test for common vulnerabilities in safe labs, and document fixes.",
    tools: ["Linux & Shell", "Networking (TCP/IP, HTTP)", "Browser DevTools / Labs", "SIEM / Log Concepts", "OWASP Basics"],
    subfields: [
      { name: "Defensive Security / SOC", focus: "Log analysis, alert triage, incident response workflows." },
      { name: "Application & Cloud Security", focus: "Common web flaws, secure auth, access controls." },
      { name: "Offensive Security / Pentesting", focus: "Authorized lab testing, vulnerability identification, reporting." }
    ],
    pros: ["Builds deep understanding of how networks, OS, and web apps work", "Structured hands-on practice labs available online"],
    cons: ["Requires careful legal/ethical boundaries (lab/authorized targets only)", "Log review and documentation can feel repetitive"],
    semesters: [
      { sem: 1, title: "Linux & Networking Basics", items: ["Linux command line, permissions, and shell basics", "How the internet works: IP, DNS, HTTP/HTTPS", "Basic programming & scripting concepts"] },
      { sem: 2, title: "Protocols & Core CS", items: ["TCP/IP, ports, headers, and basic traffic inspection", "Core DSA & operating system basics", "Practice beginner command-line / network labs"] },
      { sem: 3, title: "Web Security Fundamentals", items: ["How web apps handle sessions, inputs, and cookies", "Common web vulnerabilities & defensive fixes", "Write clear vulnerability & remediation notes"] },
      { sem: 4, title: "Systems & Access Control", items: ["Authentication, authorization, and least privilege", "Basic cryptography concepts (hashing vs encryption)", "Complete guided security lab challenges"] },
      { sem: 5, title: "Monitoring & Incident Response", items: ["Reading system & application logs for anomalies", "Incident triage steps & root-cause notes", "Build a small log-parsing or security audit project"] },
      { sem: 6, title: "Cloud & AppSec Practices", items: ["Securing APIs, secrets, and cloud permissions", "Safe configuration & patching habits", "Prepare for security internships / labs"] },
      { sem: 7, title: "Capstone & Interview Prep", items: ["Capstone security lab/audit or defensive tool", "Networking, OS, and core CS interview prep", "Document hands-on practice responsibly"] },
      { sem: 8, title: "Internship / Final Capstone", items: ["Complete security/IT internship or capstone", "Refine technical writeups & portfolio", "Move into entry role or specialized study"] }
    ]
  },
  {
    id: "cloud-devops",
    name: "Cloud, DevOps & Reliability",
    accent: "text-rose-300 border-rose-500/40 bg-rose-500/10",
    summary: "Automate builds and deployments, package software into containers, and keep applications reliable and observable.",
    whatYouDo: "Configure environments, automate build/test/deploy workflows, inspect logs and metrics when issues occur, and improve reliability.",
    tools: ["Linux & CLI", "Git & CI Workflows", "Containers (Docker)", "Cloud Basics", "Monitoring & Logs"],
    subfields: [
      { name: "Cloud Engineering", focus: "Compute, storage, networking, and managed cloud services." },
      { name: "DevOps & Automation", focus: "Automated pipelines, repeatable setups, scripting." },
      { name: "Site Reliability Engineering", focus: "Uptime, latency, error budgets, alerting, incident habits." }
    ],
    pros: ["Bridges development and operations cleanly", "Strong practical value for any team shipping software"],
    cons: ["Configuration and environment issues can be subtle to debug", "Requires discipline to keep cloud resources clean & safe"],
    semesters: [
      { sem: 1, title: "CLI, Git & System Basics", items: ["Command-line navigation, files, and environment variables", "Git branches, commits, and collaboration basics", "Basic scripting & programming logic"] },
      { sem: 2, title: "Networking & Core DSA", items: ["DNS, HTTP, ports, and client-server flow", "Core DSA & operating system concepts", "Deploy a simple static site online"] },
      { sem: 3, title: "Containers & Repeatable Setups", items: ["Container concepts: images, containers, volumes, ports", "Package a small app so it runs consistently", "Automate routine local/script tasks"] },
      { sem: 4, title: "Automated Pipelines & Cloud Core", items: ["Automated checks & deployments on code push", "Core cloud concepts: compute, storage, networking, IAM", "Host a multi-part project and document setup"] },
      { sem: 5, title: "Infrastructure & Scaling Basics", items: ["Declarative configuration & environment management", "Load balancing & horizontal scaling concepts", "Practice diagnosing failed builds/deployments"] },
      { sem: 6, title: "Observability & Internships", items: ["Logs, metrics, health checks, and basic alerts", "Postmortem / root-cause documentation habits", "Apply for DevOps/cloud/backend internships"] },
      { sem: 7, title: "Capstone & Core CS Prep", items: ["Capstone reliable deployment or automation project", "OS, CN, DBMS, and DSA revision", "Interview & architecture explanation practice"] },
      { sem: 8, title: "Internship / Final Capstone", items: ["Complete internship or capstone project", "Document architecture diagrams & runbooks", "Transition to role or further study"] }
    ]
  },
  {
    id: "emerging-tech",
    name: "Human-Centred & Emerging Tech",
    accent: "text-fuchsia-300 border-fuchsia-500/40 bg-fuchsia-500/10",
    summary: "Shape user interfaces and usability, build mobile experiences, or connect code with sensors and embedded hardware.",
    whatYouDo: "Sketch user flows or wireframes, test usability, build mobile or hardware prototypes, and iterate based on real feedback.",
    tools: ["UI Wireframing / Prototyping", "Mobile / App Frameworks", "C/C++ & Sensors (IoT)", "User Testing Notes", "Git"],
    subfields: [
      { name: "UI/UX & Product Design", focus: "User flows, wireframes, visual hierarchy, usability testing." },
      { name: "Mobile & Cross-Platform Dev", focus: "Apps for phones/tablets, navigation, offline/device states." },
      { name: "IoT, Embedded & Robotics", focus: "Microcontrollers, sensors, actuators, hardware-software integration." }
    ],
    pros: ["Tangible, visual, or physical prototypes are easy to demo", "Encourages empathy for real users and physical constraints"],
    cons: ["Hardware parts or device testing can add setup friction", "Balancing aesthetics, usability, and technical constraints takes iteration"],
    semesters: [
      { sem: 1, title: "Logic, Design & Coding Basics", items: ["Basic programming (C/C++ or JS) & problem solving", "How people interact with screens and devices", "Basic sketching/wireframing & Git"] },
      { sem: 2, title: "Core DSA & Prototyping", items: ["Core DSA fundamentals", "Build a simple interactive prototype (UI flow, mobile screen, or basic circuit/code)", "Gather feedback from peers"] },
      { sem: 3, title: "Track Foundations", items: ["Focus on UI/UX flows, mobile app basics, or microcontroller I/O", "Handle user inputs, states, or sensor readings cleanly", "Build a focused Semester 3 project"] },
      { sem: 4, title: "Connected Features & Testing", items: ["Connect app/device to data or simple backend services", "Run structured usability or hardware test checks", "Iterate based on observed friction"] },
      { sem: 5, title: "Refinement & Performance", items: ["Improve responsiveness, battery/resource efficiency, or UX clarity", "Document edge cases & failure modes", "Build a demo-ready project"] },
      { sem: 6, title: "Showcase & Internships", items: ["Prepare case studies, demos, or expo prototypes", "Apply for relevant internships or project roles", "Strengthen core CS basics"] },
      { sem: 7, title: "Capstone & Career Prep", items: ["Capstone project with clear user/system validation", "DSA & core CS fundamentals for interviews", "Portfolio walkthrough & presentation prep"] },
      { sem: 8, title: "Internship / Final Capstone", items: ["Complete internship or capstone project", "Archive clean code, demos, and project notes", "Move into next career or academic step"] }
    ]
  }
];

const ASSESSMENT_QUESTIONS = [
  {
    id: 1,
    layer: 1,
    layerName: "Layer 1: Interests & Work Style",
    question: "When a tool or system behaves unexpectedly, what do you most enjoy doing?",
    options: [
      { label: "Spotting patterns in what happened and testing ideas to improve accuracy.", scores: { "ai-ml": 3, "data-science": 2 } },
      { label: "Organizing numbers or records to see what the data actually shows.", scores: { "data-science": 4, "ai-ml": 1 } },
      { label: "Fixing the user flow or building a working feature people can use.", scores: { "software-eng": 4, "emerging-tech": 2 } },
      { label: "Checking how access, rules, or traffic could be abused or protected.", scores: { "cybersecurity": 4 } },
      { label: "Automating the setup and checking logs so it stays reliable.", scores: { "cloud-devops": 4 } }
    ]
  },
  {
    id: 2,
    layer: 1,
    layerName: "Layer 1: Interests & Work Style",
    question: "Which type of everyday activity feels most natural to you?",
    options: [
      { label: "Comparing statistics, trends, and cause-and-effect stories.", scores: { "data-science": 4, "ai-ml": 2 } },
      { label: "Designing clean layouts, apps, or interactive experiences.", scores: { "emerging-tech": 3, "software-eng": 3 } },
      { label: "Solving puzzles, finding loopholes, or investigating clues.", scores: { "cybersecurity": 4 } },
      { label: "Experimenting with smart automation and pattern recognition.", scores: { "ai-ml": 4 } },
      { label: "Streamlining repetitive tasks behind the scenes.", scores: { "cloud-devops": 4 } }
    ]
  },
  {
    id: 3,
    layer: 1,
    layerName: "Layer 1: Interests & Work Style",
    question: "How do you feel about math, logic, and structured problem solving?",
    options: [
      { label: "I enjoy math, probability, and modeling patterns from data.", scores: { "ai-ml": 4, "data-science": 3 } },
      { label: "I like practical numbers, tables, and visual comparisons.", scores: { "data-science": 4 } },
      { label: "I prefer step-by-step software logic and building features.", scores: { "software-eng": 4, "cloud-devops": 2 } },
      { label: "I like understanding systems, networks, and rules closely.", scores: { "cybersecurity": 3, "cloud-devops": 3 } },
      { label: "I prefer visual design, user interaction, or physical/device tinkering.", scores: { "emerging-tech": 4 } }
    ]
  },
  {
    id: 4,
    layer: 1,
    layerName: "Layer 1: Interests & Work Style",
    question: "How do you prefer to work on a project?",
    options: [
      { label: "Running experiments, comparing results, and refining models or analysis.", scores: { "ai-ml": 3, "data-science": 3 } },
      { label: "Building visible features step by step and testing them in a browser or device.", scores: { "software-eng": 4, "emerging-tech": 2 } },
      { label: "Investigating edge cases, configurations, and system behavior carefully.", scores: { "cybersecurity": 3, "cloud-devops": 3 } },
      { label: "Observing how users react to a layout or prototype and iterating.", scores: { "emerging-tech": 4, "software-eng": 2 } }
    ]
  },
  {
    id: 5,
    layer: 2,
    layerName: "Layer 2: Starting-Point Check (No Penalties)",
    question: "What is your current coding comfort level?",
    options: [
      { label: "Starting from zero / I don't know yet.", readiness: 0, level: "Zero" },
      { label: "Know basic variables, loops, and simple conditions.", readiness: 1, level: "Beginner" },
      { label: "Can write functions, use basic data structures, and debug simple code.", readiness: 2, level: "Developing" },
      { label: "Comfortable building multi-file scripts or small applications.", readiness: 3, level: "Intermediate" }
    ]
  },
  {
    id: 6,
    layer: 2,
    layerName: "Layer 2: Starting-Point Check (No Penalties)",
    question: "How familiar are you with Git, databases/SQL, or command-line tools?",
    options: [
      { label: "I don't know yet — haven't used them.", readiness: 0 },
      { label: "Heard of them; tried a few basic commands or queries.", readiness: 1 },
      { label: "Can use them with guides or documentation.", readiness: 2 },
      { label: "Use them regularly for coursework or projects.", readiness: 3 }
    ]
  },
  {
    id: 7,
    layer: 2,
    layerName: "Layer 2: Starting-Point Check (No Penalties)",
    question: "About how many hours per week can you spend on self-paced learning & projects?",
    options: [
      { label: "Under 5 hours/week", readiness: 0, hours: "Under 5 hrs/wk", pace: "Foundation-First" },
      { label: "5–10 hours/week", readiness: 1, hours: "5–10 hrs/wk", pace: "Balanced" },
      { label: "More than 10 hours/week", readiness: 2, hours: "10+ hrs/wk", pace: "Focused" }
    ]
  },
  {
    id: 8,
    layer: 3,
    layerName: "Layer 3: Specialization Direction",
    question: "Which topic sounds most interesting to explore in depth?",
    options: [
      { label: "How predictive models and modern AI systems learn from data.", scores: { "ai-ml": 4 } },
      { label: "Querying data, building dashboards, and finding insights.", scores: { "data-science": 4 } },
      { label: "Building websites, APIs, and full-stack user applications.", scores: { "software-eng": 4 } },
      { label: "Finding security weaknesses, monitoring logs, and defending systems.", scores: { "cybersecurity": 4 } },
      { label: "Automating deployments, containers, and cloud reliability.", scores: { "cloud-devops": 4 } },
      { label: "UI/UX design, mobile apps, or hardware/IoT prototypes.", scores: { "emerging-tech": 4 } }
    ]
  },
  {
    id: 9,
    layer: 3,
    layerName: "Layer 3: Specialization Direction",
    question: "Which type of challenge sounds most engaging for a semester project?",
    options: [
      { label: "Predicting outcomes or classifying images/text from sample data.", scores: { "ai-ml": 4, "data-science": 2 } },
      { label: "Analyzing a messy dataset and presenting clear takeaways.", scores: { "data-science": 4 } },
      { label: "Creating a complete web app with forms, data storage, and clean UI.", scores: { "software-eng": 4 } },
      { label: "Auditing a sample app/network in a lab and writing security fixes.", scores: { "cybersecurity": 4 } },
      { label: "Setting up automated builds, containers, and uptime checks.", scores: { "cloud-devops": 4 } },
      { label: "Designing an intuitive app interface, mobile app, or sensor prototype.", scores: { "emerging-tech": 4 } }
    ]
  },
  {
    id: 10,
    layer: 3,
    layerName: "Layer 3: Specialization Direction",
    question: "When choosing a path for the next few semesters, what matters most right now?",
    options: [
      { label: "Understanding intelligent systems & data-driven problem solving.", scores: { "ai-ml": 3, "data-science": 2 } },
      { label: "Shipping practical software products end to end.", scores: { "software-eng": 4 } },
      { label: "Learning security mindsets, networks, and defensive habits.", scores: { "cybersecurity": 4 } },
      { label: "Mastering automation, infrastructure, and reliable delivery.", scores: { "cloud-devops": 4 } },
      { label: "Combining user experience, mobile apps, or physical/interactive tech.", scores: { "emerging-tech": 4 } }
    ]
  }
];
