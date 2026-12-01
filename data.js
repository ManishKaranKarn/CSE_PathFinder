const FIELDS=[
{id:"ai",n:"AI & Intelligent Systems",t:"Teach software to learn, predict, see and write.",
ov:"Builds systems that learn patterns from data to predict, classify, see or generate. It mixes maths, programming and careful experimentation.",
day:["Clean and label data, then train and compare models","Read papers or documentation and reproduce results","Work out why a model fails on certain inputs"],
real:"Much of the work is preparing data and evaluating results, not building impressive models. Maths comfort and patience with slow experiments help.",
subs:[
{id:"ml",n:"Core ML & Predictive Modeling",b:"Models that predict numbers or categories from tabular data.",a:"Tune a model that predicts house prices",p:"Why does my model score well in testing but fail in real use?",s:"scikit-learn, feature engineering, evaluation",pr:"Marks or price predictor with proper evaluation"},
{id:"genai",n:"Generative AI & LLM Applications",b:"Apps built on language models: chat, search, summaries.",a:"Build a chatbot that answers from your class notes",p:"How do I make an AI answer reliably from my own documents?",s:"Prompting, retrieval, APIs, evaluation",pr:"Notes question-and-answer assistant using retrieval"},
{id:"cv",n:"Computer Vision & Edge AI",b:"Software that understands images and video, often on small devices.",a:"Detect objects in camera images",p:"How can a phone camera recognise things without internet?",s:"OpenCV, CNNs, model compression",pr:"Image classifier running on a phone or webcam"}],
ord:["Python and basic maths (vectors, probability)","Data handling with NumPy and pandas","Classic machine learning with scikit-learn","Neural networks with PyTorch or TensorFlow","Specialise in language or vision, and deploy one project"],
proj:{g:"Predict something simple from a real dataset and explain how good the prediction is.",pre:"Python basics and comfort opening CSV files",st:["Pick a small public dataset (for example student performance)","Clean it and explore it with charts","Train two models and compare them on data they have not seen","Write a one-page findings note"],dn:"A test score is reported and at least one failure case is discussed",ex:"Turn it into a small web demo"},
subj:["Linear Algebra","Probability & Statistics","Data Structures & Algorithms","Calculus","Database Systems"]},
{id:"da",n:"Data & Analytics",t:"Turn raw data into decisions people can act on.",
ov:"Turns raw data into answers through queries, dashboards, statistics and the pipelines that deliver clean data.",
day:["Query databases to answer business questions","Build dashboards and explain trends","Fix broken data pipelines and bad records"],
real:"Messy data and unclear questions are normal. Explaining findings clearly matters as much as technical skill.",
subs:[
{id:"bi",n:"Data Analytics & Business Intelligence",b:"Dashboards and reports that guide decisions.",a:"Build a sales dashboard",p:"Why did sales drop last month?",s:"SQL, Excel, Power BI or Tableau",pr:"Dashboard on a public retail dataset"},
{id:"ds",n:"Applied Data Science",b:"Statistics and modeling to answer real questions.",a:"Test whether a change really helped",p:"Which customers are likely to leave?",s:"Python, statistics, experiments",pr:"Churn analysis with a clear recommendation"},
{id:"de",n:"Data Engineering",b:"Pipelines and storage that deliver reliable data.",a:"Automate a daily data load",p:"How do we move millions of records reliably?",s:"SQL, Python, Airflow, warehouses",pr:"Daily pipeline from a public API into a database"}],
ord:["Spreadsheets and SQL","Python with pandas","Statistics and visualisation","Dashboards or modeling","Pipelines and cloud warehouses"],
proj:{g:"Answer one real question with a public dataset and present it as a short dashboard.",pre:"Basic spreadsheets and SQL basics",st:["Choose a dataset and write three questions","Load it into SQLite or a sheet and clean it","Compute the answers with SQL","Build charts and a one-page summary"],dn:"Each question has a chart and a plain-language conclusion",ex:"Refresh the data automatically every day"},
subj:["Database Management Systems","Probability & Statistics","Data Structures & Algorithms","Discrete Mathematics","Operating Systems"]},
{id:"sw",n:"Software & Product Engineering",t:"Build the apps and services people use every day.",
ov:"Designs and builds apps and services, from the screens people touch to the servers behind them.",
day:["Write and review code for new features","Fix bugs and write tests","Talk through requirements with designers and teammates"],
real:"Most time goes to reading existing code, debugging and teamwork. Shipping steadily beats clever one-off work.",
subs:[
{id:"fe",n:"Frontend & UI Engineering",b:"The parts of an app that users see and touch.",a:"Make a page responsive and accessible",p:"Why is this page slow and clumsy on phones?",s:"HTML, CSS, JavaScript, React",pr:"Responsive portfolio or dashboard interface"},
{id:"be",n:"Backend & APIs",b:"Servers, databases and APIs behind apps.",a:"Design an API for a booking system",p:"How do we keep data correct when many users act at once?",s:"Node, Python or Java, SQL, REST, authentication",pr:"REST API with a database and login"},
{id:"fs",n:"Full-Stack Product Engineering",b:"Own a feature from screen to database.",a:"Ship a complete small product",p:"How do I take an idea to a working product?",s:"Frontend, backend and deployment",pr:"Deployed expense tracker with accounts"}],
ord:["One language well (JavaScript, Python or Java)","Git and the command line","HTML, CSS and one frontend framework","Backend, APIs and databases","Testing and deployment"],
proj:{g:"Build and deploy a small app that stores real data.",pre:"Programming basics and Git basics",st:["Write down three features and build only those","Build the screens and connect them to a small backend","Store data in a database","Deploy it and write a README"],dn:"A public link anyone can open, with a README",ex:"Add login and automated tests"},
subj:["Object-Oriented Programming","Data Structures & Algorithms","Database Systems","Software Engineering","Operating Systems"]},
{id:"sec",n:"Cybersecurity & Digital Trust",t:"Protect systems and people from attacks.",
ov:"Protects systems and people by detecting attacks, preventing weaknesses and testing defences with permission.",
day:["Review alerts and logs for suspicious activity","Check applications and cloud setups for weaknesses","Write reports that explain risks and fixes"],
real:"It needs solid fundamentals first (networks, operating systems, web). Ethics and written permission are non-negotiable, and many careers start on the defensive side.",
subs:[
{id:"soc",n:"Defensive Security / SOC",b:"Monitor, detect and respond to attacks.",a:"Investigate a suspicious login alert",p:"How do we spot an attacker among millions of log lines?",s:"Networking, logs, SIEM, incident response",pr:"Home lab with log monitoring and detection rules"},
{id:"appsec",n:"Application & Cloud Security",b:"Make software and cloud setups safe by design.",a:"Find an insecure login flow in code",p:"How do we stop leaked keys and common web flaws?",s:"OWASP Top 10, secure coding, access control",pr:"Security review of a small web app, with fixes"},
{id:"pt",n:"Offensive Security / Penetration Testing",b:"Authorised attacks that reveal weaknesses before criminals do.",a:"Solve a capture-the-flag challenge",p:"How would an attacker get in here?",s:"Web and network testing, Linux, scripting",pr:"Capture-the-flag write-ups and a documented practice-lab test"}],
ord:["Networking and Linux basics","Python or Bash scripting","Web and security fundamentals","Beginner challenges on legal practice platforms","Specialise: defence, application security or testing"],
proj:{g:"Build a small home lab and document one attack and how you would detect it.",pre:"Linux and networking basics",st:["Set up two virtual machines on an isolated network","Run a simple scan and record what it shows","Check the logs for the activity you caused","Write a short report with fixes"],dn:"A report with evidence, risk and fix, using only your own lab",ex:"Add automatic alert rules"},
subj:["Computer Networks","Operating Systems","Cryptography","Database Systems","Software Engineering"]},
{id:"cloud",n:"Cloud, DevOps & Reliability",t:"Keep software running reliably at scale.",
ov:"Runs software reliably on cloud platforms, using automation to build, release and monitor it.",
day:["Write scripts and pipelines that deploy code","Watch dashboards and fix outages","Tune cost, speed and reliability"],
real:"On-call duty and incidents are real. Many roles expect some development or system experience, so early projects matter.",
subs:[
{id:"ce",n:"Cloud Engineering",b:"Design and run infrastructure on AWS, Azure or GCP.",a:"Host an app on a cloud server",p:"How do we design a cheap setup that can grow?",s:"Cloud basics, networking, infrastructure as code",pr:"Static site plus API on a free cloud tier"},
{id:"dev",n:"DevOps & Automation",b:"Automate building, testing and releasing software.",a:"Set up automatic deployment on every commit",p:"How do we release safely many times a day?",s:"Git, CI/CD, Docker, Linux",pr:"CI/CD pipeline that tests and deploys an app"},
{id:"sre",n:"Site Reliability Engineering",b:"Keep services fast and available using engineering.",a:"Find out why a service slowed down",p:"How do we know the system is healthy before users complain?",s:"Monitoring, Linux, incident response",pr:"Monitoring dashboard with alerts for a sample app"}],
ord:["Linux and the command line","Networking basics and Git","Docker containers","One cloud platform and CI/CD","Monitoring, Kubernetes basics and infrastructure as code"],
proj:{g:"Package a small app in a container and deploy it automatically.",pre:"Linux basics and one simple app",st:["Write a Dockerfile for your app","Push to GitHub with a workflow that runs tests","Deploy automatically to a free cloud tier","Add a health check and basic monitoring"],dn:"Pushing a commit redeploys the app without manual steps",ex:"Describe the infrastructure as code"},
subj:["Operating Systems","Computer Networks","Distributed Systems","Database Systems","Software Engineering"]},
{id:"hct",n:"Human-Centred & Emerging Tech",t:"Design experiences for people and devices.",
ov:"Designs and builds experiences for people and devices: interfaces, mobile apps, connected hardware and robots.",
day:["Sketch flows and test them with real users","Build mobile screens or device firmware","Test devices and fix hardware-software problems"],
real:"Fast-moving and varied. Hardware work needs lab time and patience, and design work needs feedback from users, not just opinions.",
subs:[
{id:"ux",n:"UI/UX & Product Design",b:"Shape how products look, flow and feel.",a:"Redesign a confusing sign-up screen",p:"Why do users give up on this app?",s:"User research, Figma, prototyping",pr:"Case study redesign tested with five users"},
{id:"mob",n:"Mobile & Cross-Platform Development",b:"Apps for phones using Android, iOS or Flutter.",a:"Build a habit tracker app",p:"How do we make one app work well on every phone?",s:"Kotlin or Swift, Flutter, React Native",pr:"Mobile app with local storage and one API"},
{id:"iot",n:"IoT, Embedded Systems & Robotics",b:"Software that runs on sensors, boards and robots.",a:"Read a sensor and send the data to a phone",p:"How can a tiny device run for months on a battery?",s:"C or C++, microcontrollers, sensors",pr:"Sensor dashboard using an ESP32 or Arduino"}],
ord:["Design basics and one programming language","Wireframing and prototyping, or C basics","Build screens or read sensors","Add data, storage and APIs","Test with users or devices and polish"],
proj:{g:"Build and test one small usable product or device prototype.",pre:"Basic programming",st:["Describe one user problem in a sentence","Sketch the screens or the circuit","Build the smallest working version","Test it with three to five people and note what changed"],dn:"A prototype used by others, with notes on what you changed",ex:"Publish a case study"},
subj:["Object-Oriented Programming","Digital Electronics","Computer Organization","Software Engineering","Human-Computer Interaction"]}
];
const T1=[
{q:"A puzzle takes you hours. What keeps you going?",m:1,o:[["Spotting a pattern in the clues","ai da","A"],["Trying things until something clicks","sw hct","H"],["Needing to know exactly why it works","sec cloud","S"],["Making the solution neat and clear for others","hct sw","C"]]},
{q:"Which free-time activities would you enjoy?",m:2,o:[["Studying match stats or game data","da ai","A"],["Taking apart gadgets or tinkering with electronics","hct","H"],["Customising settings and fixing glitches on devices","cloud sec","S"],["Designing posters, edits or layouts","hct sw","C"]]},
{q:"You find a bug in an app. What do you do first?",m:1,o:[["Look at the data to see when it started","da ai","A"],["Reproduce it and poke around","sw","H"],["Think about how the parts connect and what else could break","cloud sec","S"],["Think about how the screen could have been clearer","hct","C"]]},
{q:"What would you most like to build?",m:2,o:[["A tool that predicts or recommends things","ai da","A"],["A website or app people use daily","sw hct","C"],["A system that never goes down","cloud","S"],["A lock nobody can pick","sec","S"]]},
{q:"How do you prefer to learn something new?",m:1,o:[["Read first, then experiment with numbers","ai da","A"],["Build first, read when stuck","sw hct","H"],["Understand the whole system before touching it","cloud sec","S"],["Study examples and adapt them","hct sw","C"]]},
{q:"Which investigation sounds most interesting?",m:2,o:[["Why did sales drop last month?","da","A"],["How did someone get into this account?","sec","S"],["Why is the site slow only at night?","cloud sw","S"],["Why do users give up at checkout?","hct sw","C"]]},
{q:"What is your ideal work rhythm?",m:1,o:[["Deep solo focus on one hard problem","ai sec","A"],["Quick build-and-test loops","sw hct","H"],["Steady ownership of something that must keep running","cloud","S"],["Working with people to decide what to make","hct da","C"]]},
{q:"What feels most satisfying?",m:1,o:[["A chart that reveals a surprising truth","da ai","A"],["Something you built working on a real device","hct sw","H"],["A system surviving a failure unnoticed","cloud sec","S"],["Someone saying your design was easy to use","hct sw","C"]]}
];
const LEVELS=["I haven't tried this yet","I have heard of it, but don't understand it","I understand the basics","I have built or used it in a small project"];
const T2=[
{q:"Programming basics (variables, loops, functions)",f:"Pick Python or C++ and write 20 tiny programs."},
{q:"Logic and data structures (arrays, sorting, recursion)",f:"Solve easy array and string problems, then learn lists, stacks and queues."},
{q:"Maths and statistics (probability, averages, matrices)",f:"Revise probability, averages and matrices through small worked examples."},
{q:"Databases and SQL",f:"Learn SELECT, WHERE and JOIN on a small SQLite database."},
{q:"Web and APIs (HTML, JavaScript, calling an API)",f:"Build a plain HTML page, then fetch data from a public API."},
{q:"Operating systems and Linux (terminal commands)",f:"Practise terminal basics: files, permissions and processes."},
{q:"Computer networks (IP address, DNS, HTTP)",f:"Learn what happens when you open a website: DNS, HTTP and TCP."},
{q:"Git and debugging",f:"Create a GitHub repo, commit daily and learn to read error messages."}
];
const T3=[
{q:"Your college results portal crashes on results day. What do you want to do?",o:[["Check monitoring and logs to find what failed first","cloud"],["Look for signs that someone is attacking it","sec"],["Fix the code that caused the crash","sw"],["Study usage data to predict future spikes","da"]]},
{q:"A club wants fewer no-shows at its events.",o:[["Analyse past attendance to find the causes","da"],["Build a reminder app","sw"],["Build a model that predicts who will not show","ai"],["Redesign the sign-up experience","hct"]]},
{q:"Your team must release a feature every week.",o:[["Automate testing and deployment","cloud"],["Design the screens and flows","hct"],["Build the server side and APIs","sw"],["Check each release for security holes","sec"]]},
{q:"A hospital wants to review X-rays faster.",o:[["Train a model to flag possible issues in images","ai"],["Clean and organise the patient-record pipeline","da"],["Make sure the records are protected","sec"],["Build a simple screen for doctors","hct"]]},
{q:"A smart-farm project needs soil monitoring.",o:[["Program the sensors and a small board","hct"],["Analyse readings to advise on watering","da"],["Create a cloud service that stores the readings","cloud"],["Add AI to predict crop problems","ai"]]},
{q:"You are handed a messy spreadsheet of one million rows.",o:[["Clean it and find the story in it","da"],["Write a program that processes it automatically","sw"],["Train something to find patterns","ai"],["Check it for sensitive information that must be protected","sec"]]},
{q:"A friend's startup website feels slow and confusing.",o:[["Speed it up and fix the layout","sw"],["Watch people use it and redesign it","hct"],["Move it to a setup that can grow","cloud"],["Add a chatbot that answers visitor questions","ai"]]},
{q:"Someone reports a suspicious message that looks like it came from your college.",o:[["Investigate where it came from and who clicked it","sec"],["Build a tool that flags messages like it","ai"],["Track clicks and report the impact","da"],["Make the real emails look unmistakably official","hct"]]}
];
const COMMON=[
[["prog","Learn one language (Python or C++): variables, loops, functions",1,"b"],["logic","Practise 20 small logic puzzles or beginner problems",1,"z"],["git","Create a GitHub account and commit your first repository",2],["math","Revise discrete maths and basic algebra for coming courses",2],["hello","Build a tiny command-line project (calculator or quiz)",3,"b"]],
[["dsa1","Arrays, strings and recursion: solve 30 easy problems",1],["oop","Learn object-oriented basics and write a small class-based program",1],["term","Get comfortable in the terminal (files, permissions, processes)",2],["proj1","Finish a mini project and publish it with a README",2],["cp","Join one beginner coding contest",3]],
[["dsa2","Linked lists, stacks, queues and trees: 40 problems",1],["db","Learn SQL and database design alongside your DBMS course",1],["web","Build one small web page that calls an API",2],["git2","Open a pull request on any open-source repository",3]],
[["os","Operating systems: processes, memory, scheduling (and lab work)",1],["net","Computer networks: HTTP, DNS and TCP basics",1],["dsa3","Graphs and dynamic programming basics: 40 medium problems",2],["proj2","Build a solo or team project that uses a database",2],["site4","Draft a resume and a simple portfolio page",3]],
[["core5","Software engineering and algorithms: add tests to one project",1],["res5","Build the starter project from the Fields page",1],["int5","Apply for internships, open-source programs or research projects",2],["mock5","Practise two mock interviews or short technical talks",3]],
[["proj6","Ship a larger project to a public link or demo",1],["cert6","Study one recognised course or certification in your field",2],["plan6","Decide your after-B.Tech route (jobs, GATE, MS or startup)",1],["oss6","Contribute to an open-source or community project",3]],
[["cap7","Plan the final-year project and choose a mentor",1],["prep7","Begin route-specific preparation (placements, GATE, MS tests or product work)",1],["int7","Complete an internship or a substantial project",2],["net7","Write a short post or record a demo video about your work",3]],
[["cap8","Complete and document the final-year project",1],["app8","Apply for roles or programs on your chosen route",1],["rev8","Revise core CS subjects for interviews or exams",2],["next8","Write your 12-month plan after graduation",3]]
];
const TIERS=[1,2,1,2,2,3,1,3];
const FTASKS={
ai:["Python and NumPy basics","Revise vectors, probability and statistics","Explore a real dataset with pandas and charts","Train first models with scikit-learn","Learn neural networks with PyTorch","Reproduce a small paper or Kaggle notebook","Build and deploy an AI demo","Write up your results and their limits"],
da:["Spreadsheets and SQL basics","Practise 30 SQL queries including JOINs","Python with pandas for cleaning data","Statistics: distributions and hypothesis tests","Build a dashboard in Power BI or Tableau","Try a Kaggle analysis competition","Build a small data pipeline","Present findings in a one-page report"],
sw:["Learn one language well and use Git","Build three small programs with tests","Make an HTML, CSS and JavaScript project","Learn a backend framework and REST","Design a database schema and use an ORM","Add authentication and tests","Deploy a full product to a public URL","Write documentation and a case study"],
sec:["Linux and networking fundamentals","Learn Python or Bash for scripting","Study web security and the OWASP Top 10","Complete beginner labs on legal platforms","Set up a home lab and monitor its logs","Write capture-the-flag or lab reports","Learn cloud and identity security basics","Document one secure-design review"],
cloud:["Linux command line and Git","Networking and DNS basics","Containers with Docker","Deploy a project on a free cloud tier","Set up CI/CD for a project","Learn monitoring and logging basics","Try infrastructure as code (Terraform)","Write an incident review for a practice outage"],
hct:["Design basics and one programming language","Sketch screens or circuits for a small idea","Prototype in Figma or on a breadboard","Build a mobile app or sensor project","Add storage and an API","Test with three to five users or devices","Polish and publish a prototype","Write a case study with lessons learned"]
};
const AFTER=[
{n:"Industry placements",fit:"You want a salaried technical role soon after graduating.",p:["Processes usually include online tests, technical rounds (data structures, CS fundamentals, projects) and an HR round. Requirements differ by company.","Start data structures practice, a resume and two solid projects by Semester 5.","Practise aptitude, communication and mock interviews.","Check each company's eligibility rules. Nothing about selection is guaranteed."]},
{n:"GATE, M.Tech, research and PSUs",fit:"You enjoy fundamentals and may want advanced study or a public-sector route.",p:["GATE scores can be used for M.Tech admissions and by some public-sector recruiters. Cutoffs and rules change each year, so check official notices.","Core subjects: algorithms, operating systems, databases, networks, theory of computation and maths.","Start steady revision from Semester 5 and solve previous papers.","Research paths need strong fundamentals and a mentor who can guide a project."]},
{n:"MS abroad",fit:"You want specialised study, research exposure or an international route.",p:["Typical needs: strong grades, projects or research, a statement of purpose, recommendation letters, and language or entrance tests where required.","Shortlist universities in Semesters 5 and 6, and check deadlines and funding on official pages.","Research experience or a publication helps for research programs.","Costs are significant, so plan funding early."]},
{n:"Startups, indie products and freelancing",fit:"You like building and shipping, and can accept uncertain income.",p:["Build and ship small products to learn the full cycle.","Talk to real users before building much.","Freelance on small projects with a few trusted clients to build credibility.","Income can be irregular. Keep studies and savings in view."]}
];
