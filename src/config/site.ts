import type {
  AboutConfig,
  AchievementsConfig,
  CertificationCredential,
  EducationEntry,
  ExperienceEntry,
  FooterConfig,
  HeroConfig,
  JournalEntryData,
  LeadershipEntry,
  NavItem,
  PersonConfig,
  ProjectEntry,
  PublicationEntry,
  ResearchConfig,
  SocialConfig,
  TechCategoryData,
  ThemeConfig,
} from "@/types";

// ============================================================================
// THEME — single source of truth for the visual system.
// Change these values to restyle the entire site without touching components.
// ============================================================================
export const theme: ThemeConfig = {
  background: "#04070D",
  backgroundElevated: "#0B1220",
  surface: "#0D1522",
  surfaceSecondary: "#101B2B",
  text: "#EAF3FF",
  muted: "#9AA9BE",
  mutedDim: "#6B7A90",
  primary: "#7CC7FF",
  secondary: "#5EEAD4",
  accent: "#A78BFA",
  border: "rgba(148, 163, 184, 0.14)",
  borderStrong: "rgba(148, 163, 184, 0.2)",
  glow: "rgba(124, 199, 255, 0.22)",
};

// ============================================================================
// PERSON
// ============================================================================
export const siteUrl = "https://www.usmanazfar.dev";

export const person: PersonConfig = {
  name: "Usman Azfar",
  shortName: "Usman Azfar",
  title: "Software Engineer · Researcher · Systems Builder",
  shortBio:
    "I build dependable AI for high-consequence systems — working across AI, software engineering, edge systems, and social impact.",
  email: "usmanazfarshafiq@gmail.com",
  phone: "+923246967670",
  location: "Lahore, Pakistan",
  resumeUrl: "/documents/Usman_Azfar_CV.pdf",
};

// ============================================================================
// NAVIGATION
// ============================================================================
export const navigation: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Courses", href: "#certifications" },
  { label: "Impact", href: "#impact" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

// ============================================================================
// HERO
// ============================================================================
export const hero: HeroConfig = {
  eyebrow: "USMAN AZFAR",
  headline: "Software Engineer . Researcher . Systems Builder",
  statement: "I build dependable AI for high-consequence systems.",
  description:
    "I build reliable software systems for real-world problems, working across financial infrastructure, AI, edge systems, and research—turning complex technical ideas into practical, measurable solutions that perform under real-world constraints.",
  ctaPrimary: { label: "Explore My Work", href: "#experience" },
  ctaSecondary: { label: "Download CV", href: person.resumeUrl },
  indicators: [
    { label: "BS Computer Science", value: "PUCIT" },
    { label: "CGPA", value: "3.93 / 4.00" },
    { label: "Rank", value: "1st in Batch (New Campus)" },
  ],
};

// ============================================================================
// EDUCATION
// ============================================================================
export const education: EducationEntry[] = [
  {
    id: "bscs",
    degree: "BS Computer Science",
    institution: "PUCIT",
    parentInstitution: "University of the Punjab",
    location: "Lahore, Pakistan",
    period: "2022 — 2026",
    score: "3.93 / 4.00",
    scoreLabel: "CGPA",
    highlight: "1st in Batch (New Campus)",
    resultUrl: "/documents/BCSF22M512.pdf",
    resultLabel: "View result card",
    primary: true,
  },
  {
    id: "fsc",
    degree: "FSc Pre-Medical",
    institution: "Punjab College of Science",
    location: "Lahore / Sahiwal, Pakistan",
    period: "2019 — 2021",
    score: "1083 / 1100",
    scoreLabel: "98.5%",
    highlight: "Among top 5 in class",
    resultUrl: "/documents/FSC_Certificate-blurred.png",
    resultLabel: "View result card",
  },
  {
    id: "matric",
    degree: "Matriculation - Science",
    institution: "Hira Public School",
    location: "Nankana Sahib, Pakistan",
    period: "2017 — 2019",
    score: "1080 / 1100",
    scoreLabel: "98.2%",
    highlight: "2nd in District",
    resultUrl: "/documents/Matric_Certificate-blurred.png",
    resultLabel: "View result card",
  },
  {
    id: "elementary",
    degree: "Elementary Education",
    institution: "Al Janoub International School",
    location: "Saudi Arabia",
    period: "2013 — 2017",
    score: "A+",
    scoreLabel: "Result",
    highlight: "Among top 2 in class",
    resultUrl: "/documents/Saudia_modified.pdf",
    resultLabel: "View result card",
  },
];

// ============================================================================
// TECH STACK
// ============================================================================
export const techStack: TechCategoryData[] = [
  {
    id: "languages",
    label: "Languages",
    items: [
      { name: "Java", relatedProjectIds: ["marlin", "openboxes", "campuscore", "hisaab-ai"], relatedExperienceIds: ["infotech"] },
      { name: "Python", relatedProjectIds: ["hisaab-ai", "helmx"], relatedExperienceIds: ["tekvill"] },
      { name: "Kotlin", relatedProjectIds: ["moneymate", "home-assistant"] },
      { name: "JavaScript" },
      { name: "SQL", relatedProjectIds: ["marlin"], relatedExperienceIds: ["infotech"] },
      { name: "x86 Assembly", relatedProjectIds: ["8086-debugger"] },
      { name: "C / C++", relatedExperienceIds: ["ta-os"] },
    ],
  },
  {
    id: "backend",
    label: "Backend & Frameworks",
    items: [
      { name: "Spring Boot", relatedProjectIds: ["marlin", "openboxes"], relatedExperienceIds: ["infotech"] },
      { name: "Jakarta Servlets / JSP", relatedProjectIds: ["campuscore"] },
      { name: "Grails", relatedProjectIds: ["openboxes"] },
      { name: "Hibernate / GORM", relatedProjectIds: ["openboxes"] },
      { name: "JDBC", relatedProjectIds: ["campuscore"] },
      { name: "FastAPI", relatedProjectIds: ["hisaab-ai"], relatedExperienceIds: ["tekvill"] },
      { name: "REST APIs", relatedProjectIds: ["marlin", "openboxes"], relatedExperienceIds: ["infotech"] },
    ],
  },
  {
    id: "ai-ml",
    label: "AI / ML",
    items: [
      { name: "TensorFlow", relatedExperienceIds: ["tekvill"] },
      { name: "TFLite" },
      { name: "ONNX Runtime", relatedExperienceIds: ["tekvill"] },
      { name: "PyTorch", relatedExperienceIds: ["tekvill"] },
      { name: "scikit-learn", relatedExperienceIds: ["tekvill"] },
      { name: "NumPy" },
      { name: "MediaPipe" },
      { name: "Hugging Face", relatedExperienceIds: ["tekvill"] },
      { name: "FAISS", relatedExperienceIds: ["tekvill"] },
      { name: "ChromaDB", relatedExperienceIds: ["tekvill"] },
      { name: "Edge AI Deployment", relatedProjectIds: ["helmx"] },
      { name: "NLP", relatedProjectIds: ["hisaab-ai"], relatedExperienceIds: ["tekvill"] },
      { name: "LLM Prompting & RAG", relatedExperienceIds: ["tekvill"] },
      { name: "Multi-Agent Systems", relatedProjectIds: ["hisaab-ai"] },
      { name: "MCP" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    items: [
      { name: "Android SDK", relatedProjectIds: ["moneymate", "home-assistant"] },
      { name: "Firebase / Firestore", relatedProjectIds: ["moneymate"] },
    ],
  },
  {
    id: "data-cloud",
    label: "Data & Cloud",
    items: [
      { name: "MySQL", relatedProjectIds: ["campuscore"] },
      { name: "Oracle", relatedExperienceIds: ["infotech"] },
      { name: "AWS" },
      { name: "Docker", relatedProjectIds: ["hisaab-ai"], relatedExperienceIds: ["tekvill"] },
    ],
  },
  {
    id: "tools-hardware",
    label: "Tools & Hardware",
    items: [
      { name: "Git / GitHub" },
      { name: "Maven", relatedProjectIds: ["campuscore"] },
      { name: "Gradle", relatedProjectIds: ["moneymate"] },
      { name: "JUnit", relatedProjectIds: ["campuscore", "hisaab-ai"] },
      { name: "Linux" },
      { name: "Raspberry Pi (I2C, UART, BLE, GPIO)", relatedProjectIds: ["helmx"] },
    ],
  },
];

// ============================================================================
// WORK EXPERIENCE
// ============================================================================
export const experience: ExperienceEntry[] = [
  {
    id: "infotech",
    role: "Associate Software Engineer — Java Spring Boot",
    organization: "InfoTech Group",
    period: "March 2026 — Present",
    primary: true,
    overview:
      "Engineer production-grade backend systems for Marlin, an enterprise brokerage and financial-markets platform, building and optimizing financial workflows with Java, Spring Boot, REST APIs, and relational databases — including the integration of Ethiopia's Fayda national digital ID into client onboarding.",
     responsibilities: [
    "Design, develop, and optimize enterprise-scale financial modules — Client Onboarding, Money Market, Cash Management, Fund Withdrawal, Rollover, and Termination — that support core brokerage and market operations.",
    "Engineer end-to-end transaction workflows spanning trade processing, confirmation, cash management, settlement, and client operations.",
    "Build secure backend services with authentication and authorization controls, integrating business logic with relational data systems.",
    "Integrated the Fayda national digital ID (MOSIP eSignet, OpenID Connect) into Marlin's sign-up, online and broker-assisted onboarding, and mobile app: a server-side Authorization Code flow with PKCE and private_key_jwt client authentication, signed-token and UserInfo verification against JWKS, and enforcement of verified identity data, including joint holders and beneficiaries. Extended verification to previously registered clients, joint holders and beneficiaries, with atomic record updates and an account-wide verification status across web, mobile and login.",
    "Automate and optimize operational workflows for cash settlement, reporting, and client communications to reduce manual intervention and processing overhead.",
  ],
    systems: [
      "Client Onboarding",
      "Money Market",
      "Cash Management",
      "Rollover & Termination",
      "Trade Processing",
      "Trade Confirmation",
      "Cash Settlement",
      "JasperReports",
      "Client Email Workflows",
      "Funds Withdrawal & Deposit",
      "Authentication / Authorization",
      "Fayda National ID Integration",
    ],
    impact: [
      "Reduced operational processing time by approximately 30–35% through backend workflow optimization and automation.",
      "Optimized financial workflows and backend processing logic to improve execution efficiency and reduce unnecessary operational overhead.",
      "Delivered production-ready financial workflows spanning client onboarding, money-market operations, cash management, trade processing, and settlement.",
      "Automated previously operationally intensive processes, reducing manual intervention across critical brokerage workflows.",
      "Contributed to end-to-end trade lifecycle processing, from transaction execution and confirmation through cash settlement.",
      "Improved consistency and reliability of financial operations by translating complex business workflows into structured backend services.",
      "Built and integrated reporting and client-communication workflows to streamline operational visibility and follow-up.",
      "Brought national-ID verification to client onboarding on web and mobile, with verified identity data enforced for main holders, joint holders, and beneficiaries."
    ],
    technologies: [
    "Java",
    "Spring Boot",
    "REST APIs",
    "OpenID Connect / OAuth 2.0",
    "SQL",
    "Oracle",
    "Relational Databases",
    "JasperReports",
    "SVN",
  ],
  },
  {
    id: "tekvill",
    role: "AI/ML Intern",
    organization: "Tekvill",
    period: "Sep 2025 — Feb 2026",
    overview:
      "Completed a six-month part-time internship (20 hours per week) within Tekvill's AI & Data Science Engineering Division, contributing to intelligent systems development and production-oriented machine learning workflows — from data preparation and model development to evaluation, optimization, and deployment.",
    credential: {
      label: "Internship completion certificate",
      href: "/documents/certificates/tekvill-ai-ml-internship.pdf",
    },
    responsibilities: [
      "Developed, evaluated, and benchmarked predictive statistical models and deep neural networks using Python, PyTorch, TensorFlow, and Scikit-learn.",
      "Engineered Retrieval-Augmented Generation (RAG) pipelines, integrated semantic vector embeddings using FAISS and ChromaDB, and fine-tuned open-weight language models using Hugging Face Transformers.",
      "Built automated data preprocessing and feature engineering pipelines, including feature normalization, imputation, and outlier detection for large-scale heterogeneous datasets.",
      "Prepared and packaged trained models for production-ready inference using FastAPI, Docker, and ONNX Runtime.",
      "Performed latency profiling and evaluated model performance using F1-score, Precision, Recall, and ROC-AUC metrics.",
      "Contributed to an AI-powered profile automation and enhancement solution using Python, NLP, and LLMs.",
    ],
    impact: [
      "Reduced manual profile-related effort by approximately 85% through AI-powered automation.",
      "Achieved 94% positive user feedback, demonstrating strong adoption and perceived usefulness of the AI solution.",
      "Increased user engagement by approximately 35% following productionization of the platform.",
      "Gained hands-on experience across the full machine learning lifecycle, from data quality and model development to efficient inference and production readiness.",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Hugging Face Transformers",
      "RAG",
      "FAISS",
      "ChromaDB",
      "FastAPI",
      "Docker",
      "ONNX Runtime",
      "NLP",
      "Deep Learning",
      "MLOps",
    ],
  },
  {
    id: "ta-os",
    role: "Teaching Assistant — Operating Systems and Data Structures & Algorithms",
    organization: "PUCIT",
    period: "12 months",
    overview:
      "Mentored 160+ students in Operating Systems and Data Structures, translating complex systems and algorithmic concepts into practical implementation skills through labs, debugging, and one-to-one guidance.",
    responsibilities: [
      "Led practical lab sessions covering processes, threads, CPU scheduling, memory management, synchronization, file systems, and core data structures.",
      "Provided one-to-one guidance on debugging, algorithm design, and systems programming, helping students bridge the gap between theoretical concepts and working implementations.",
      "Supported students in developing stronger problem-solving and systems-level reasoning through hands-on programming exercises.",
    ],
    impact: ["Mentored 160+ students in operating systems, data structures, and systems-level programming.",
              "Helped students translate theoretical concepts into working implementations through practical labs and debugging support.",
              "Strengthened students' algorithmic problem-solving and systems-thinking skills through individualized mentorship."],
    technologies: ["Operating Systems", "Data Structures", "C/Cpp", "Systems Programming","Algorithm Design"],
  },
];

// ============================================================================
// DAILY ENGINEERING JOURNAL
// Day-by-day notes from InfoTech Group, newest first.
// ============================================================================
export const engineeringJournal: JournalEntryData[] = [
  {
    id: "journal-2026-12-03",
    experienceId: "infotech",
    date: "2026-12-03",
    title: "Money Market – Maturity Processing & Client Account Codes",
    category: "Marlin SML (Malawi)",
    context:
      "Made pending termination and partial termination requests mature when their end date passes. Fixed the generator for the next money market account code. Fixed an inv-client update that returned the wrong MM code. Filtered inactive regions out of the regions lookup. Analysed the QA Tomcat log.",
    problem:
      "An unapproved termination request blocked maturity. Its reinvestment child could then be approved against a parent that had already matured. The MM code was row count + 1, so codes had gaps and duplicates after deletes, and INV_ACCOUNTS was ignored. Every inv-client update inserted a new account row, while the GET returned the oldest one. QA's Tomcat was started twice, and both copies ran the app's schedulers.",
    investigation: "",
    solution:
      "Matured past-due pending requests with a clear comment for each status, and released their amount back to the outstanding amount. Kept reinvestment children pending, with a clear error if someone tries to approve one. Skipped legacy parents that already have an approved child. Rewrote the code generator: the next number after the highest MM code in either table, skipping any code already used in either table, with each issued code held for its user. Made updates change the existing account row, and made the GET return the latest one. Limited the regions query to active rows. Confirmed on QA that the double start wrote nothing. Tested every change against the dev database inside rolled-back transactions.",
    impact:
      "Transactions no longer stay unprocessed because a request was never approved, and outstanding amounts recover correctly. MM codes have no gaps or duplicates. Saved codes come back exactly as sent. Inactive regions are hidden. The QA build was delivered with test notes. Unit tests, 5 maturity integration tests and the account-code checks all passed.",
    learning:
      "Testing against the real database inside a rolled-back transaction gives real evidence without leaving any test data behind. Generate identifiers from existing data, not from row counts.",
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "Oracle SQL", "JUnit", "Mockito", "Apache Tomcat"],
  },
  {
    id: "journal-2026-12-02",
    experienceId: "infotech",
    date: "2026-12-02",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Find out why the \"unreachable\" error came back on QA after another project was run on the same server, and make the fix permanent. (On 30 Nov I had also diagnosed an error on the provider's own login page as a partner-configuration problem on their side.)",
    problem:
      "The certificates hadn't changed, although the provider's certificate chain had been updated in the meantime. The real cause was that the server's application server didn't choose its own Java: it followed the system-wide default, and the other project had switched that default back to the old Java.",
    investigation: "",
    solution:
      "I confirmed from the running process which Java it was using, then pinned this application server to the maintained OpenJDK 8 in its own startup settings file. I used a version-independent path, so routine security updates of the JDK don't break it and other projects on the server aren't affected. I added this step to the production runbook, with the reasons and the remaining risks, and explained the incident to the team in plain language.",
    impact:
      "The flow works again, and switching projects on the shared server can no longer bring the error back. The production runbook now covers both the trust store and the Java selection.",
    learning:
      "A fix that depends on a shared, system-wide default isn't finished. Pin the dependency where only your application reads it.",
    technologies: ["Java", "OpenJDK", "Apache Tomcat", "Red Hat Enterprise Linux", "TLS/PKI"],
  },
  {
    id: "journal-2026-11-30",
    experienceId: "infotech",
    date: "2026-11-30",
    title: "Money Market – Contract Outstanding Amount & Schedulers",
    category: "Marlin SML (Malawi)",
    context:
      "Compared the new outstanding amount spec with the current code. Prepared questions for the BA and agreed the release rules. Reviewed why the maturity and termination schedulers only process today's transactions. Fixed a second issue with offline drafts on QA.",
    problem:
      "The new spec releases principal on rollover and termination, which reversed the rule implemented earlier. The scheduler queries looked like \"<= today\", but a second filter limited them to today only, so a missed day was never processed. Removing that limit would process the old backlog in one go and fail every minute on rows that can never be processed. A second draft for the same broker failed on QA with \"Client Code null already exist\".",
    investigation: "",
    solution:
      "Wrote a match/difference analysis of the spec against the code and 16 questions for the BA. Agreed the plan: an amount counts while the transaction is approved and not matured, terminated or rolled over. Traced the scheduler filters. Sized the backlog on dev and the rows that would keep failing, and proposed an approval-status filter. For the draft issue, compared the unique index on dev and QA. QA had the older two-column version, which treats two drafts of the same broker as duplicates. Gave a drop-and-recreate script that keeps the index name the backend uses to report the error.",
    impact:
      "The outstanding amount rules were confirmed before any code was written. Scheduler risks were sized before any change. QA can save multiple drafts per broker, and real client codes are still unique.",
    learning:
      "Sort out conflicts in the requirements with the BA before writing code. A query can look like it catches up on missed days while another filter quietly stops it.",
    technologies: ["Java", "Spring Boot", "Spring Scheduling", "Oracle SQL (function-based indexes)"],
  },
  {
    id: "journal-2026-11-27",
    experienceId: "infotech",
    date: "2026-11-27",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Find out why every verification on the QA server failed with \"Fayda unreachable\" while the same flow worked from the development machine, and fix it so the fix can be repeated in production.",
    problem:
      "The provider's pages loaded from the QA server's command line, so the network looked fine. The backend's log only said the TLS handshake failed, without the underlying reason. The network to the provider was also intermittently timing out, which hid the real cause. Codes are single-use, so each test needed a fresh login.",
    investigation: "",
    solution:
      "I narrowed the cause step by step: which Java the server process actually ran, and whether that Java's trust store contained the provider's root certificate. The server's Java was an older build whose built-in trust list predated the provider's newer root certificate, while command-line tools used the operating system's up-to-date list. I proved it on the development machine by removing that root from a copy of the trust store, which reproduced the exact failure. The fix was to run the server on the operating system's maintained OpenJDK 8 build and add the root to the system trust anchors, keeping the same Java version. I then wrote a production runbook: the problem, the root cause, the proof, step-by-step fix and verification, and rollback.",
    impact:
      "Verification worked end to end on QA, with no code change and no Java version upgrade. Production now has a tested runbook instead of a repeat investigation.",
    learning:
      "\"Reachable from the command line\" doesn't mean \"reachable from the application\". Different tools on the same server can trust different certificate lists.",
    technologies: ["Java (JSSE, keytool)", "OpenJDK", "TLS/PKI", "OpenSSL", "Red Hat Enterprise Linux", "Apache Tomcat"],
  },
  {
    id: "journal-2026-11-24",
    experienceId: "infotech",
    date: "2026-11-24",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Build the deployable package for QA, analyse QA's server logs, and over the next two days help with the callback page not loading and a final configuration check.",
    problem:
      "The logs QA sent showed an error that the new code no longer produces, so they couldn't be explained by the latest build. The callback page failure could have several causes on the tester's machine, the frontend or the provider's side, and I couldn't see their screen.",
    investigation: "",
    solution:
      "I built the package offline and checked that it contained the new startup check and the correct settings. From the log dates and messages I showed the server was still running the old build, and gave QA the steps to replace it, including removing the old unpacked folder. For the callback page, I listed the likely causes in order with what QA should look at for each. I also checked which scripts QA had run, warning them that the rollback scripts in the same folder would undo the schema.",
    impact: "QA deployed the correct build and finished their configuration, ready for end-to-end testing.",
    learning:
      "Read the log for its timestamp and exact message before its meaning. A log from an old build looks like a bug in the new one.",
    technologies: ["Java", "Maven", "Apache Tomcat", "Linux", "Oracle SQL"],
  },
  {
    id: "journal-2026-11-23",
    experienceId: "infotech",
    date: "2026-11-23",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Change the startup behaviour so that a national ID problem disables only that feature, with a clear message, while the rest of the platform keeps working. Also load the private key from the application configuration instead of an environment variable, and add a switch that lets brokers save clients without verification.",
    problem:
      "Every part of the platform that touched the feature had to keep working with the feature off: client saves, approvals, sign-up, login and reports. The status shown to users had to stay meaningful during an outage, and the switch could weaken the verification guarantee if it applied to the wrong people.",
    investigation: "",
    solution:
      "I replaced the fail-fast check with a startup check that logs one clear line explaining what's wrong. When the check fails, the feature's endpoints return a \"temporarily unavailable\" error in the same format as other errors, and the rest of the platform runs as if the feature were switched off. After discussing it with the team, I kept the \"Pending\" status during an outage so users can simply try again later. The new switch applies only to broker saves, records the client as unverified, and leaves the investor's own flow unchanged. I updated the configuration reference and the commit and QA guides, and confirmed that none of the changes needed new SQL.",
    impact:
      "A configuration mistake can no longer take the platform down. 303 automated tests passed, run twice. QA can copy the committed properties file as it is.",
    learning:
      "Failing fast is right for a core dependency and wrong for an optional feature. Decide how far a failure should spread before deciding when to detect it.",
    technologies: ["Java", "Spring Boot (conditional configuration)", "Spring MVC", "JOSE/JWK", "JUnit"],
  },
  {
    id: "journal-2026-11-20",
    experienceId: "infotech",
    date: "2026-11-20",
    title: "Client Onboarding – Existing Client Data Migration",
    category: "Marlin SML (Malawi)",
    context:
      "Checked the client identification values filled by the backfill script. Reviewed the client code rules for MM-only clients and clients with both accounts. Wrote a query to fill missing client codes. Checked which other new features could affect existing clients.",
    problem:
      "The backfill had to be proven correct for every client, not just a sample. The backend does not enforce the client code rule when an MM-only client later adds a secondary market account. It depends on what the frontend sends. Older clients were created before several new fields existed.",
    investigation: "",
    solution:
      "Recalculated the identification value for all 1,238 dev clients from each client's own contact details and compared it with what was stored. Confirmed the script also fits QA. Mapped the client code behaviour for each account combination against dev data. Wrote an Oracle MERGE that fills empty client codes from the SM or MM account code. Found two wider gaps: old clients have no opened or submission date, so editing one would set today's date, and most old clients have no SM/MM market flag, which hides them from the new market filter. Confirmed both gaps can be fixed with scripts, without code changes.",
    impact:
      "All 1,238 values matched, with no client getting another client's ID. Two data problems that would have affected about 19,500 QA clients were found before release, with a clear plan to fix them.",
    learning:
      "A new feature also has to be checked against existing data, not only new records. The riskiest bugs come from fields that never existed for old records.",
    technologies: ["Oracle SQL (MERGE)", "Java", "Spring Boot"],
  },
  {
    id: "journal-2026-11-19",
    experienceId: "infotech",
    date: "2026-11-19",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Help QA bring the integration up on their server, from the first failed API call to a working configuration.",
    problem:
      "QA's first call returned \"405 Method Not Allowed\", which pointed away from the real cause. After they added the configuration, the whole application stopped starting, not only the national ID feature. QA also wasn't sure why the identity provider's response came back to a local frontend address instead of the server.",
    investigation: "",
    solution:
      "I traced the 405: QA's properties file had no integration settings, so the endpoints were never created and the framework's static-file handler answered instead. I gave QA one complete configuration block and the steps to set the private key on Windows and, the next day, on their Linux server. For the startup failure, I confirmed read-only that the database was ready and found that the private key wasn't visible to the server process. A deliberate fail-fast startup check was then stopping everything. I also explained the redirect flow: the identity provider sends the browser back to the registered callback address, so the frontend must run at that address.",
    impact:
      "QA understood each failure and had a working configuration. The startup failure also showed that a configuration problem in one feature shouldn't take down the whole product, which led to the next change.",
    learning:
      "An unhelpful error code usually means the request never reached your code. Check that the component exists before debugging what it does.",
    technologies: ["Java", "Spring Boot", "Apache Tomcat", "Linux", "OpenID Connect", "Oracle SQL"],
  },
  {
    id: "journal-2026-11-18",
    experienceId: "infotech",
    date: "2026-11-18",
    title: "Broker Application Setup",
    category: "Marlin SML (Malawi)",
    context:
      "Documented the hard-coded terms & conditions document types in the save API. Prepared a clean commit of the recent changes.",
    problem:
      "Document type IDs 1001 and 1002 are hard-coded and deliberately missing from the document types table. A future developer could easily reuse them by mistake. The working folder also had build output, IDE files, crash logs and generated web-service classes that showed as changed but didn't belong to this work.",
    investigation: "",
    solution:
      "Added a detailed comment above the save API: what each ID means, why it is hard-coded, how a document is identified, and which endpoints return it. Compared file timestamps against the start of the work to confirm exactly which source files were changed. Separated those from unrelated changes and from the test files the team wanted left out.",
    impact:
      "The commit had exactly the 9 changed source files and the 2 new ones, with nothing missing and nothing unrelated. Integration tests were kept out of the commit as the team wanted.",
    learning:
      "A hard-coded value needs a comment that explains why it exists and what must never be done with it. Without git, file timestamps are a reliable way to reconstruct what changed.",
    technologies: ["Java", "Spring Boot", "Maven"],
  },
  {
    id: "journal-2026-11-17",
    experienceId: "infotech",
    date: "2026-11-17",
    title: "Client Onboarding & Money Market Contracts",
    category: "Marlin SML (Malawi)",
    context:
      "Found why offline clients could not be saved as drafts on QA. Fixed how a money market contract's outstanding amount treats finished transactions. Reviewed date handling in the money market code for a server running in Malawi. Added separate money market and secondary market terms & conditions PDFs for each broker.",
    problem:
      "Draft saves worked on dev but returned a 500 on QA, and the payload gave no hint why. In the outstanding amount, transactions that were rolled over or partly terminated were counted twice. Two maturity-notification queries used the database clock, which on dev was stuck in July. So they matched the wrong transactions. The broker documents table has no market column, so it couldn't tell the two PDFs apart.",
    investigation: "",
    solution:
      "Compared the QA and dev schemas and found a NOT NULL constraint on CLIENT_CODE that exists only on QA. Gave a schema change that works on any environment. Changed the outstanding query so that finished transactions keep their consumed amount. Switched the notification queries from SYSDATE to CURRENT_DATE. Stored the two PDFs as new document types (1001 and 1002), saved and read through the existing application-setups APIs, plus one GET endpoint that returns both. Started my own instance on a separate port so the team's running app was not touched, and tested end to end through the HTTP API.",
    impact:
      "QA can save offline drafts. Contract outstanding amounts no longer count rolled-over and partly terminated amounts twice. Notifications match the right maturities. Brokers can upload terms & conditions per market without a database change. All 10 end-to-end checks and 27 unit tests passed.",
    learning:
      "When something works on dev and fails on QA, compare the schemas before reading the code. Existing columns, used carefully, can avoid a table change.",
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "Oracle SQL", "JUnit", "REST APIs"],
  },
  {
    id: "journal-2026-11-13",
    experienceId: "infotech",
    date: "2026-11-13",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Make sure the documentation and configuration reference matched the code, and confirm that the combined database script would run cleanly on the QA database before committing it.",
    problem:
      "The configuration reference had drifted from the settings in code and in the properties file. The QA database is shared and its state wasn't known, so a failed or partial script run there would have blocked testing.",
    investigation: "",
    solution:
      "I compared every setting in code against the properties file and the reference document and filled the gaps. On the QA database I ran only read-only queries: the script's own pre-run checks, a comparison of QA's tables with development's, and a check that the combined script recreates exactly the schema already proven on development.",
    impact:
      "All pre-run checks passed on QA without changing anything there, so the script could be committed with confidence. The configuration reference now covers every setting.",
    learning:
      "Check a script against the real target environment, read-only, before handing it over. A few queries cost minutes; a failed run on a shared database costs a day.",
    technologies: ["Oracle SQL", "Java", "Spring Boot", "Technical Documentation"],
  },
  {
    id: "journal-2026-11-12",
    experienceId: "infotech",
    date: "2026-11-12",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Integrate another developer's changes to shared client files with the integration code, fix the issues the merge exposed, and prepare everything QA needs to start testing.",
    problem:
      "The update caused a merge conflict in the client save logic and silently dropped a logging setting. Soon after, newly approved clients started showing an empty creation date. The new mapping wrote the Java value, often empty, on every insert and update, so the database default never applied and edits wiped existing dates. Separately, the frontend sent an empty value for \"no beneficiaries\", which the backend didn't treat as \"delete all\". The database changes were also spread across nine scripts written over three weeks.",
    investigation: "",
    solution:
      "I compared the merged files with the previous implementation and restored what the merge lost. I made the creation date database-generated and read-only to the application, and copied the application's original date to the client record at approval, as the business wanted. I handled the empty beneficiary list on the backend because the frontend couldn't change in time. I combined the nine scripts into one ordered QA script with safety checks at the top, and wrote a commit list with a table of every configuration setting and its QA value.",
    impact:
      "Creation dates are correct for new clients and can no longer be cleared by an edit. QA received one script and one checklist instead of nine scripts and scattered notes. 290 automated tests and 133 integration tests passed after the merge.",
    learning:
      "After merging someone else's change, test the flows it touches, not only the conflict you resolved. The creation date bug was in code that merged cleanly.",
    technologies: ["Java", "Spring Boot", "JPA/Hibernate", "Oracle SQL", "SVN", "JUnit"],
  },
  {
    id: "journal-2026-11-11",
    experienceId: "infotech",
    date: "2026-11-11",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Review the whole integration from the first day's work, fix real bugs and remove unused code without changing behaviour. Then support a new case found in testing: an online applicant who chose a different ID type, which the broker switches to the national ID before approval.",
    problem:
      "After three weeks of incremental changes, some edge cases only showed up when the parts were read together. For example, a verification finishing in its last seconds could be expired by the cleanup job while the log reported success. In the new case, the broker was refused because the verification belonged to the investor's online flow, and the broker needed to verify and save in one step without saving the new ID type first.",
    investigation: "",
    solution:
      "I split the review into three areas (sign-in and cryptography, the verification flow and SQL, and the hooks into existing client saves) and checked each finding against the code and the development database before changing anything. I fixed eight bugs, including the cleanup timing, an unsaved outcome being logged as a success, personal data not being cleared on expired records, and an update endpoint that let one person hold two accounts of the same kind. For the broker case, a broker's verification of an online applicant is now stored as a broker-owned result, and one save writes the new ID type, the verified identity data and the duplicate-protection link together. I then wrote a single change history listing every new and modified file in order.",
    impact:
      "289 automated tests and 133 integration tests against the development database passed, and the original behaviour was confirmed unchanged. Brokers can now complete onboarding for applicants who started with another ID type.",
    learning:
      "Verify every review finding before fixing it. Several \"issues\" turned out to be deliberate configuration choices, and changing them would have broken agreed behaviour.",
    technologies: ["Java", "Spring Boot", "Spring Transactions", "JDBC", "Oracle SQL", "JUnit", "H2"],
  },
  {
    id: "journal-2026-11-10",
    experienceId: "infotech",
    date: "2026-11-10",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Gave the frontend each investor's Fayda status at login so it can decide whether to prompt for verification without an extra API call, then tested verification of existing clients end to end with the QA and frontend teams.",
    problem:
      "Login sessions are created and refreshed in several places, and the new lookup must never stop someone from logging in. In testing, a client can only be verified once, so the team needed a way to run the same scenario again and again.",
    investigation:
      "Traced every place a session is issued or refreshed, and checked each test client's data before handing it to QA.",
    solution:
      "Added the status to the login response and recalculated it on every session refresh, designed so a lookup problem never blocks a login. For testing, wrote a reset script that returns a test client and everyone on their account to Pending, touching only the data verification had changed. I dry-ran it in a rolled-back transaction before handing it over.",
    impact:
      "The frontend can drop a status call from every login. The first live verification of an existing client succeeded on the development environment, and QA can now repeat the flow as often as needed. The full suite of 280 automated tests and 125 integration tests passed.",
    learning:
      "Build the tools that make a feature testable as part of the feature. A safe, repeatable reset script did more for testing speed than any single fix.",
    technologies: ["Java", "Spring Boot", "Spring Security", "Oracle SQL (PL/SQL)", "JUnit"],
  },
  {
    id: "journal-2026-11-06",
    experienceId: "infotech",
    date: "2026-11-06",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Let clients, joint holders and beneficiaries who registered before the integration verify their identity with Fayda now, and showed their status in the web screens and the mobile app.",
    problem:
      "Unlike a new registration, there's no save step afterwards: the record already exists, so it has to be updated safely the moment verification completes. An investor and their broker could act on the same account at once, and showing one status for an account is harder than it looks when it holds several people.",
    investigation:
      "Mapped who should be allowed to verify whom across online clients, offline clients, joint holders and beneficiaries before writing any code.",
    solution:
      "Added a verification flow for existing clients with clear permission rules. When verification completes, a single transaction updates the person's identity details, checks the account for duplicates and closes the request; any failure rolls everything back. The status is derived from existing data rather than a new column, and the mobile lists combine everyone on an account into one status: Pending if anyone still needs to verify, Verified only when all have.",
    impact:
      "Existing clients can now verify without re-registering, on web and mobile. 252 automated tests passed, plus 33 new integration tests against the development database that create and clean up their own data.",
    learning:
      "When a status can be derived from data you already have, derive it. Storing a second copy creates a new way for the two to drift apart.",
    technologies: ["Java", "Spring Boot", "Spring Transactions", "JDBC", "Oracle SQL", "JUnit"],
  },
  {
    id: "journal-2026-11-05",
    experienceId: "infotech",
    date: "2026-11-05",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Allowed clients, joint holders and beneficiaries verified through Fayda to be saved without an ID number, since Fayda doesn't provide one, while leaving every other ID type exactly as it was.",
    problem:
      "The ID number was used in places that had nothing to do with onboarding, including features that group a person's accounts together and beneficiary validation. Some downstream processes also genuinely need the number and can't simply skip it.",
    investigation:
      "Searched for every reader of the field, not just the screens that write it, and confirmed which paths were already safe before changing anything.",
    solution:
      "Changed only what needed it: for Fayda records, the features that identify the same person now rely on the verified identity instead of the ID number, and beneficiary validation skips the number check for Fayda beneficiaries only. The processes that still need the number were documented as open items for the business.",
    impact:
      "Fayda records can be saved without an ID number, and no other ID type changed. 217 automated tests and 92 integration tests passed, with no leftover test data.",
    learning:
      "Search for every reader of a field before changing its rules. The risky uses were far from where the change was requested.",
    technologies: ["Java", "Spring Boot", "JPA/Hibernate", "Oracle SQL", "JUnit", "H2"],
  },
  {
    id: "journal-2026-11-04",
    experienceId: "infotech",
    date: "2026-11-04",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Fixed the gaps the frontend team found while testing online applications and broker approval with Fayda-verified investors, and removed an old database rule that conflicted with the new account-limit design.",
    problem:
      "The application details didn't tell the screen whether an investor was verified, and showed no user details for investors who had already been approved. Approval also depended on an optional field some screens didn't send, and an older database rule blocked a valid second account for the same person.",
    investigation:
      "Followed each failing screen back to the API response and compared the old database rule with the new account-limit design.",
    solution:
      "Made the verification state part of every application read, and built the user details from the client record for approved investors. Approval now relies on the data itself instead of an optional flag. I removed the conflicting rule with a reviewed script and a matching rollback, leaving one place responsible for preventing duplicates.",
    impact:
      "The frontend shows the right verification state for pending and approved investors, approvals work from every screen, and a valid second account is no longer blocked. The script was recorded as a deployment step for the other environments.",
    learning:
      "When a rule moves to a new place, remove the old version of it. Two mechanisms enforcing slightly different rules will eventually disagree, and the older one is usually the one nobody remembers.",
    technologies: ["Java", "Spring Boot", "JPA/Hibernate", "Oracle SQL", "REST APIs"],
  },
  {
    id: "journal-2026-11-03",
    experienceId: "infotech",
    date: "2026-11-03",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Looked into a broker approval in online client onboarding that was failing with HTTP 400, and reviewed the existing account rules so the business could decide on the next changes.",
    problem:
      "At first it looked like the new identity checks might be the cause. The logs said otherwise: the screen was sending data in a slightly different shape than the API expected. I also needed to give the business a clear, evidence-backed picture of the current rules.",
    investigation:
      "Confirmed the root cause in the server logs and reproduced the failing request locally.",
    solution:
      "Confirmed the cause from the logs and reproduced it locally. Wrote a small reusable fix on the backend so the API accepts the format the screen sends while still rejecting malformed input, with no change to responses or other screens. For the review, I traced the existing validation and summarised what the business needs to decide before the new rules are built.",
    impact:
      "Broker approvals are unblocked without waiting for a frontend release. The fix went in with 10 new tests and the full suite of 189 passed.",
    learning:
      "Check the logs before blaming the newest code. Accepting small variations in input while staying strict about bad data gets rid of a whole class of integration bugs.",
    technologies: ["Java", "Spring Boot", "Jackson", "JUnit", "Oracle SQL"],
  },
  {
    id: "journal-2026-11-02",
    experienceId: "infotech",
    date: "2026-11-02",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Helped the frontend team hook the new screens up to the identity and account features, and tested the full flows end to end on the dev environment.",
    problem:
      "Things that pass automated tests can still break once a real UI sends real requests: a missing field, a different data shape, steps in an unexpected order. Several of the rules depend on account type, so each combination had to be run through the actual screens.",
    investigation:
      "Checked the database after each scenario to confirm what had been recorded.",
    solution:
      "Went through the main account-opening and approval scenarios with the frontend team. After each one I checked the database to confirm everything was saved as designed. Questions from the team went back into the handoff doc.",
    impact:
      "The new features are confirmed working through the real UI. The testing also raised a few questions about the business rules, which fed into the next requirement.",
    learning:
      "Testing alongside the people who use your API is its own kind of testing. Real requests show up assumptions that unit tests never question.",
    technologies: ["Java", "Spring Boot", "Oracle SQL", "Postman", "Browser DevTools"],
  },
  {
    id: "journal-2026-10-30",
    experienceId: "infotech",
    date: "2026-10-30",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Extended Fayda verification to joint account holders and beneficiaries, and added a new business rule on account limits.",
    problem:
      "The existing code rewrites joint-holder and beneficiary records on every update, so a verification link stored the usual way would be lost on the next save. The new limit also had to stay correct when an account's details changed.",
    investigation:
      "Read through how joint holders and beneficiaries get saved, which is where the rewrite-on-update pattern showed up.",
    solution:
      "Stored each person's verification in a way that survives those updates, and added checks so the same person can't appear twice on one account. Enforced the new limit in the database, and wrote a handoff doc so the UI team could integrate without guessing.",
    impact:
      "Everyone on an account can now be identity-verified, not just the main holder. 178 local tests and all the related integration suites passed against the dev database.",
    learning:
      "Check how legacy code actually saves data before building on it. The rewrite-on-update pattern would have quietly broken the obvious design.",
    technologies: ["Java", "Spring Boot", "JPA/Hibernate", "Oracle SQL", "Technical Documentation"],
  },
  {
    id: "journal-2026-10-29",
    experienceId: "infotech",
    date: "2026-10-29",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Made account saves respect verified identity: lock verified details like legal name, prevent duplicate accounts for the same person, and keep that working through the broker approval workflow.",
    problem:
      "Account data goes through several existing save paths, each with its own transaction behaviour. The checks had to hold up even when saves happen at the same time, and a failure halfway through couldn't leave records out of step.",
    investigation:
      "Used the save-path map from the 23rd to see where each path starts and finishes its transaction.",
    solution:
      "Enforced uniqueness in the database itself rather than relying on application checks alone. Wrapped the existing saves in a single transaction so an account and its identity link are always written together or not at all, and made sure the link follows the record correctly through approval and rejection.",
    impact:
      "Verified details are now protected and duplicate identities are blocked at the database level. 152 tests passing locally and 64 integration tests passing against the dev database, with no test data left behind.",
    learning:
      "Put the rules that matter where they can't be bypassed. A database constraint holds up better than application code, and wrapping the legacy saves was safer than rewriting them.",
    technologies: ["Java", "Spring Boot", "Spring Transactions", "JPA/Hibernate", "JDBC", "Oracle SQL"],
  },
  {
    id: "journal-2026-10-28",
    experienceId: "infotech",
    date: "2026-10-28",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Wrote the integration guide the mobile team needed for the new Fayda flow, and reviewed the revised plan for enforcing verified identities in account records.",
    problem:
      "The mobile team had to test a browser-to-app redirect before the provider-side mobile setup was in place, and testing on physical devices needed some non-obvious workarounds. The enforcement plan also had to cover cases the first draft missed.",
    investigation:
      "Checked each point of the revised plan against the code.",
    solution:
      "Wrote a step-by-step mobile guide covering the API contract, the handover back into the app, error and cancellation handling, and how to test locally on Android and iOS. Then went through the revised enforcement plan point by point, checked each decision against the code, and recorded what was out of scope and why.",
    impact:
      "The mobile team could build and test without waiting on us, and enforcement work started the next day from a plan everyone had agreed on.",
    learning:
      "Docs are part of the deliverable. Explaining a flow clearly enough for another team to follow is a good way to find the gaps in it.",
    technologies: ["Technical Writing", "REST API Design", "Deep Linking", "Android/iOS Testing"],
  },
  {
    id: "journal-2026-10-27",
    experienceId: "infotech",
    date: "2026-10-27",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Let users verify with Fayda at sign-up and finish registering later, and extended the flow to the Flutter mobile app.",
    problem:
      "Verification results are short-lived by design, but people often come back much later to finish registering. On mobile, the result had to get from the browser back into the app securely, without a separate provider setup.",
    investigation:
      "Looked at how results expire and how the existing web flow could hand control back to a native app.",
    solution:
      "Added a way to link a completed verification to the user's account once they confirm their sign-up, so they can finish later and only ever see their own result. For mobile I reused the existing web flow and added a secure handover back into the app instead of building a second integration. Also brought the implementation in line with the provider's latest integration guide.",
    impact:
      "Users can verify once and register whenever they're ready, on web or mobile. 127 automated tests passing, and the mobile changes checked on the dev database.",
    learning:
      "Reusing one well-secured flow across platforms beats building a second one. The handover between them is the tricky part, so that's where the design time should go.",
    technologies: ["Java", "Spring Boot", "OAuth 2.0", "Deep Linking", "Flutter", "Oracle SQL"],
  },
  {
    id: "journal-2026-10-26",
    experienceId: "infotech",
    date: "2026-10-26",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Added confirmation emails for verified identities across the three onboarding paths (self sign-up, online registration and broker-assisted registration), then ran the real endpoints against staging for the first time.",
    problem:
      "Each path had different needs. Broker-assisted registrations often take longer to finish than online ones, so one fixed rule didn't fit everyone. The dev network connection was also unreliable at times, which broke the default timeouts.",
    investigation:
      "Worked out what each onboarding path needed, and looked at how the connection was behaving during the slow periods.",
    solution:
      "Built a templated confirmation email for each flow, with the timing rules kept in configuration so each flow can be tuned separately. Tuned the network timeouts, then ran the full flow live against staging.",
    impact:
      "First full run of the real endpoints against the identity provider's staging environment. Every step worked and the returned data mapped correctly.",
    learning:
      "Same feature, different rules for different users. Keeping those rules in config saved a few rounds of rework when requirements changed.",
    technologies: ["Java", "Spring Boot", "HTML Email Templates", "Oracle SQL", "Postman"],
  },
  {
    id: "journal-2026-10-23",
    experienceId: "infotech",
    date: "2026-10-23",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Before enforcing verified identities in account records, I mapped how client data actually gets created, updated, approved and rejected across the existing onboarding paths.",
    problem:
      "The onboarding logic is spread over several older endpoints, each with its own conventions, and approval works differently depending on how a client was onboarded. Some of the naming in the code was misleading too, so I couldn't take anything at face value.",
    investigation:
      "Traced each save path from the controller down to the database.",
    solution:
      "Traced each save path end to end and wrote down how each flow really works, from validation through approval and error handling. From that I put together a list of design decisions and open questions for the team to review.",
    impact:
      "The enforcement design is based on how the system really behaves. We found and settled several edge cases before writing any code.",
    learning:
      "In a big legacy codebase, careful reading up front is the cheapest testing you can do. The one-page data flow map paid for itself quickly.",
    technologies: ["Java", "Spring Boot", "JPA/Hibernate", "Oracle SQL", "Technical Design Documentation"],
  },
  {
    id: "journal-2026-10-22",
    experienceId: "infotech",
    date: "2026-10-22",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Made the Fayda database scripts safe to run in every environment, and built an integration suite to prove the code behaves the same on Oracle as on the in-memory test database.",
    problem:
      "H2, which we use for fast unit tests, doesn't support everything Oracle does, like time-zone-aware timestamps and function-based indexes. So tests could pass locally while the real schema behaved differently. The scripts also get run by hand on a shared database, so they had to be re-runnable and fully reversible.",
    investigation:
      "Went through the scripts object by object to find what relied on Oracle-only features.",
    solution:
      "Switched the verification time columns to time-zone-aware timestamps with database-side defaults and added the remaining indexes. Every script now has pre-checks and a matching rollback that removes everything it creates. Then wrote an Oracle integration suite that's skipped by default, only runs when you switch it on, and deletes every row it inserts.",
    impact:
      "Schema changes are now predictable and easy to undo. The Oracle suite became the safety net for every database change after this.",
    learning:
      "Fast tests on a stand-in database only get you so far. A small opt-in run against the real engine catches what they miss.",
    technologies: ["Oracle SQL", "Java", "JUnit", "JDBC", "H2"],
  },
  {
    id: "journal-2026-10-21",
    experienceId: "infotech",
    date: "2026-10-21",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Turned yesterday's proof of concept into real backend endpoints for the web frontend: start a verification, complete it, and fetch the verified result.",
    problem:
      "Partway through, verifications against staging started failing because of a change on the provider's side, and I needed to pin down the exact cause before raising it with them. The API design also had to fit within our existing security setup.",
    investigation:
      "Tested the failing responses step by step until I could show the problem was on the provider's side.",
    solution:
      "Once I'd confirmed the issue was on the provider's side, I kept verification strict and reported it with evidence instead of loosening the check. Designed the endpoints so a verification result can only be read by the session that started it. Also wrote the database migration and rollback scripts, with constraints so the same identity can't be attached twice.",
    impact:
      "Shipped with 89 automated tests. The integration suite against the shared dev database passed 28/28 and cleaned up its own data.",
    learning:
      "When something outside your control breaks, collect proof and fail closed. That's much easier to defend than a quick workaround.",
    technologies: ["Java", "Spring Boot", "REST APIs", "Oracle SQL", "JUnit", "H2"],
  },
  {
    id: "journal-2026-10-20",
    experienceId: "infotech",
    date: "2026-10-20",
    title: "Client Onboarding Validation (National ID (Fayda) Integration)",
    category: "Marlin ESX (Ethiopia)",
    context:
      "Started on the Fayda integration, so investors on our back-office platform can prove their identity with Ethiopia's national digital ID during sign-up and account registration. Today was about getting the security groundwork in place.",
    problem:
      "The staging environment didn't behave exactly the way its published configuration described, so I couldn't rely on the docs alone to know what the real integration would need.",
    investigation:
      "Ran real test logins against staging and noted every point where the behaviour differed from the spec.",
    solution:
      "Built the core security pieces first using standard OpenID Connect building blocks, all behind a feature flag so nothing touched production. Then ran real test logins against staging and wrote every difference from the spec, plus the failure cases I hit, into a findings doc for the team. Most of the later design ended up based on that doc.",
    impact:
      "We had a working end-to-end test login by the end of the first day, and a written list of the differences so nobody has to rediscover them later.",
    learning:
      "Provider docs are a starting point. A few hours testing against the real system answered things I'd never have got from reading.",
    technologies: ["Java", "Spring Boot", "OpenID Connect", "OAuth 2.0", "JWT"],
  },
];

// ============================================================================
// RESEARCH
// ============================================================================
export const research: ResearchConfig = {
  eyebrow: "RESEARCH",
  statement: "Multimodal Edge AI for Integrated Motorcycle Safety",
  interests: [
    "Crash Detection",
    "Driver Drowsiness Monitoring",
    "Edge AI",
    "Computer Vision",
    "Sensor Fusion",
    "Embedded Systems",
    "Voice Interfaces",
    "Connected Safety",
  ],
  featured: {
    id: "helmx",
    title: "HelmX — Multimodal AI Smart Helmet for Road Safety",
    summary:
      "HelmX is my bachelor's thesis, which received the highest evaluation in its cohort (59/60 among 15–20 projects): a smart-helmet research system spanning crash detection, driver drowsiness monitoring, Raspberry Pi edge computing, voice assistance, and connected safety workflows. Its hybrid crash detector — a Conv1D autoencoder with a supervised classifier over inertial-sensor windows — reaches ROC-AUC ~0.95 on held-out data and runs as an ~82 KB INT8 model on real Raspberry Pi hardware. Its deployment study and a cross-shift robustness study are available as author preprints.",
    metrics: [
      { value: "~0.95", label: "Crash classifier ROC-AUC (held-out)" },
      { value: "~82 KB", label: "INT8 model on Raspberry Pi 4" },
      { value: "180 min", label: "Live soak, zero deadline misses" },
      { value: "99.65%", label: "Decision agreement after deployment" },
    ],
    problem:
      "Rider safety involves different signals and response paths: crashes must be detected from sudden motion, drowsiness develops through changing visual and behavioral cues, and the rider needs local feedback that remains useful when connectivity is poor. A useful helmet system also has to account for cameras, sensors, audio, voice interaction, power, and communication as one constrained platform.",
    motivation:
      "The project explores how complementary sensing and local AI can support motorcycle safety without making every decision depend on a cloud connection. It brings model behavior together with practical concerns such as alert timing, input quality, power limits, voice interaction, and the reliability of hardware and communication services.",
    methodology:
      "The crash-detection track uses accelerometer and gyroscope windows with a temporal Conv1D encoder, a supervised crash classifier, and an unsupervised reconstruction signal; a local alarm gives the rider a cancellation window before a GPS/GSM emergency message. The separate camera-based drowsiness track (MediaPipe + MobileNetV3 + a temporal network, exported to ONNX) combines facial appearance with personalized eye-closure, blink, PERCLOS, yawn, head-pose, and input-quality dynamics. Both tracks are developed for edge inference, with subject-disjoint and held-out evaluation used where the datasets support it.",
    architecture:
      "The system design connects helmet cameras and IR illumination, an MPU-compatible IMU, a DHT22 temperature/humidity sensor, an MQ135 air-quality sensor, and NEO-6M GPS and SIM800L GSM modules to a Raspberry Pi-class edge layer. Separate crash and drowsiness pipelines process inertial and visual signals locally. Rider interaction includes a buzzer or vibration warning, voice-command cancellation, a voice assistant with speech recognition and spoken responses, and speaker output. BLE/MQTT, mobile and web software, and emergency messaging provide communication paths. The Android companion app is intended for rider analytics and helmet customization. The web platform presents product information and a 3D configurator, then uses Stripe Checkout in test mode for purchases. The declared hardware setup includes two 10,000 mAh batteries; their wiring and the speaker interface are unspecified. The Pi inventory is a dated configuration snapshot and does not establish end-to-end operation of every module.",
    experiments:
      "The crash model is evaluated on held-out windows and recording sessions, with multi-seed results, event-level alert rates, and additional out-of-distribution two-wheeler datasets used to probe generalization. Drowsiness work uses subject-disjoint development rotations and validation-only selection, then assesses causal video replay, event sensitivity, false alerts per hour, unavailable time, and time to first alert inside labeled clips. Clip-start timing is not treated as physiological drowsiness onset.",
    results:
      "For the crash subsystem, the supplied report records 0.95 ROC-AUC and 0.54 PR-AUC for the classifier on its held-out test split; across five seeds it reports 0.951 ± 0.011 ROC-AUC and 0.317 ± 0.058 F1. External evaluations also exposed transfer limits, including 4–14 false alerts per hour on an external scooter dataset and 0.35 classifier ROC-AUC on unseen DaRUS crashes. On a Raspberry Pi 4, the ~82 KB INT8 model ran through a 180-minute live soak with no sensor failures and no processing deadline misses, and the deployed pipeline agreed with its offline reference on 99.65% of 5,437 held-out decisions (90.21% on crash-like windows), as reported in the deployment-study preprint. These are subsystem- and dataset-specific results, not a performance claim for the complete helmet. The drowsiness track remains exploratory and has no confirmatory performance claim.",
    limitations:
      "Crash data is limited and includes staged maneuvers and simulations; the supervised crash classifier has shown poor generalization to some unseen crash types, and false-alert rates rise on external two-wheeler data. Drowsiness datasets have limited diversity and clip-level labels do not identify event onset. The October 2026 Pi inventory is a configuration snapshot, not end-to-end validation, and does not confirm every sensor, voice, camera, or communication path. HelmX is a research prototype, not a certified safety device.",
    futureWork:
      "Improve and independently confirm both AI tracks, evaluate on more diverse licensed riding data, and measure false alerts, latency, availability, and power on the target hardware. Complete and validate the voice, speaker, sensor, camera, battery, and emergency-response integrations under realistic operating conditions, while documenting which features are implemented and which remain planned.",
    images: [],
  },
};

// ============================================================================
// PUBLICATIONS
// ============================================================================
export const publications: PublicationEntry[] = [
  {
    id: "helmx-shift-preprint",
    title:
      "What Shifts Matters: Supervised, Normal-Only and Hybrid Motorcycle Crash Detectors Under Source, Vehicle, Crash-Type and Riding-Domain Shift",
    authors: "Usman Azfar",
    status: "Preprint · Dec 2026",
    venueNote: "Author preprint, December 2026",
    abstract:
      "Asks whether the robustness of a motorcycle crash detector depends on what changes between training and deployment. A supervised classifier, a normal-only reconstruction model and a jointly trained hybrid, sharing one convolutional backbone, are compared over five training seeds under pre-registered protocols: in distribution, with each of five training sources held out in turn, on an independent e-scooter dataset, across five session splits and under fifteen sensor corruptions. The supervised model leads in distribution and on unseen crash types but falls below chance on an unseen crash source or vehicle, where reconstruction holds; no learned detector generalises to unseen real road driving, where supervised alert thresholds silently reach 45–64% false positives. A training-free peak-angular-rate rule has the best worst case over all seven regimes, and mounting rotation, not sensor range, is the main sensor risk.",
    highlights: [
      { value: "0.970", label: "Supervised ROC-AUC in distribution" },
      { value: "0.321", label: "Supervised ROC-AUC on an unseen crash source (reconstruction 0.894)" },
      { value: "45–64%", label: "False-positive rate of supervised thresholds on unseen road driving" },
    ],
    researchArea: [
      "Distribution Shift",
      "Anomaly Detection",
      "Crash Detection",
      "Inertial Sensing",
      "Robustness Evaluation",
    ],
    links: [
      { label: "Author preprint, Dec 2026 (PDF)", href: "/documents/research/HelmX_What_Shifts_Matters_Preprint.pdf" },
      { label: "Research artifacts (Zenodo v1.0.0)", href: "https://doi.org/10.5281/zenodo.25092670" },
      { label: "Source code", href: "https://github.com/Usman-Azfar/HelmX-AI-Powered-Smart-Helmet/tree/crash-detection" },
    ],
    statusNote:
      "Author preprint, not peer reviewed. Protocols, scripts and per-window scores are archived in a stand-alone Zenodo record; the DOI identifies the research software and data, not the article.",
  },
  {
    id: "helmx-preprint",
    title: "Predicting Decision Coverage and Measuring Decision Fidelity in an Embedded Helmet-Mounted Crash-Detection Pipeline",
    authors: "Usman Azfar",
    status: "Preprint · Nov 2026",
    venueNote: "Author preprint, November 2026",
    abstract:
      "Asks whether an offline-trained crash-detection policy still makes the decisions it was evaluated on once it runs continuously on a helmet-mounted IMU and a Raspberry Pi 4. The paper defines decision coverage, the share of decision opportunities a guard-and-buffer pipeline actually scores, and predicts it from the timing-gap rate with a renewal model that has no fitted parameter, tested on 51 archived runs, five other window settings and a cross-platform timing replication. It measures class-conditional decision fidelity across causal preprocessing and INT8 quantization, replicates the analysis across ten retrained models, and reports a training-data unit defect that the replication exposed.",
    highlights: [
      { value: "267,891", label: "Error-free I²C reads in a 90-min run" },
      { value: "99.65%", label: "Overall decision agreement (90.21% on crash-like windows)" },
      { value: "80.99%", label: "Decision coverage in the same 90-min run" },
    ],
    researchArea: [
      "Inertial Sensing",
      "Decision Coverage",
      "Decision Fidelity",
      "Edge AI",
      "Deployment Validation",
    ],
    links: [
      { label: "Author preprint, updated Dec 2026 (PDF)", href: "/documents/research/HelmX_Deployment_Fidelity_Preprint.pdf" },
      { label: "Research artifacts (Zenodo v1.2.0)", href: "https://doi.org/10.5281/zenodo.25091405" },
      { label: "Source code", href: "https://github.com/Usman-Azfar/HelmX-AI-Powered-Smart-Helmet/tree/crash-detection" },
    ],
    statusNote:
      "Author preprint, not peer reviewed. The Zenodo DOI identifies the research software and data, not the article.",
  },
  {
    id: "helmx-thesis",
    title:
      "HelmX: An AI-Powered Smart Helmet — Edge Crash Detection, Driver-State Monitoring and Connected Rider Services",
    authors: "Usman Azfar (Group Leader), Hamza Ahmad, Abdul Hanan, and Awais Imtiaz",
    supervisor: "Dr. Tayyaba Tariq",
    status: "Bachelor's Thesis — Accepted",
    venueNote:
      "Final Year Project Report, BS Computer Science, Department of Computer Science, FCIT, University of the Punjab, Lahore · Session 2025–2026",
    links: [
      { label: "Thesis (PDF)", href: "/documents/research/HelmX_Bachelor_Thesis_2026.pdf" },
      { label: "Source code", href: "https://github.com/Usman-Azfar/HelmX-AI-Powered-Smart-Helmet" },
    ],
    abstract:
      "Describes HelmX as an integrated motorcycle-safety project spanning inertial-sensor crash detection, camera-based drowsiness monitoring, edge AI, embedded sensors, and rider-facing alert and communication features. Its system scope includes voice interaction, GPS/GSM emergency workflows, an Android companion for rider analytics and helmet customization, and a web platform for product information, build configuration, and Stripe test-mode checkout. Research claims are reported by subsystem and evaluation dataset rather than presented as a single accuracy figure for the complete system.",
    researchArea: [
      "Crash Detection",
      "Driver Monitoring",
      "Edge AI",
      "Embedded Systems",
      "Sensor Fusion",
      "Public Safety",
    ],
  },
];

// ============================================================================
// PROJECTS
// ============================================================================
export const projects: ProjectEntry[] = [
  {
    id: "marlin",
    slug: "marlin-brokerage-platform",
    title: "Marlin — Brokerage & Trade Platform",
    description:
      "An enterprise-grade financial platform for brokerage operations, trade processing, client onboarding, settlements, and reporting across complex market workflows.",
    problem:
      "Brokerage workflows involve high-risk operational complexity—client onboarding, trade confirmations, settlement processing, reporting, and secure access control all need to work reliably under strict financial-processing requirements.",
    solution:
      "Built and optimized production backend modules for Marlin using Java and Spring Boot, delivering secure APIs, financial workflow automation, and reporting capabilities that simplify operational processing while preserving reliability and traceability.",
    technologies: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "SQL",
      "JasperReports",
      "Trade Processing",
      "Cash Settlement",
      "Client Onboarding",
      "Authentication / Authorization",
      "Financial Systems"
    ],
    architecture:
      "The platform follows a modular backend architecture organized around trade lifecycle workflows, client onboarding, cash management, settlement handling, and reporting. Services are structured to support secure request flows, data integrity checks, and finance-specific communication and reporting workflows across the brokerage lifecycle.",
    results: [
      "Reduced operational processing time by approximately 30–35%",
      "Automated core brokerage workflows including onboarding, settlement, and reporting",
      "Improved reliability in client communication and financial processing pipelines",
    ],
    images: [],
    videos: [],
    featured: true,
  },
  {
    id: "openboxes",
    slug: "openboxes-open-source-contribution",
    title: "OpenBoxes — Open-Source Contribution",
    description:
      "Authored and merged a new REST API endpoint for OpenBoxes, an open-source supply-chain and inventory platform, exposing a user's roles with facility-level filtering. While investigating a follow-on issue, I also found a high-severity access-control vulnerability, reported it through a private GitHub Security Advisory, and confirmed it with a runtime proof of concept. I'm credited as the reporter and have submitted a patch with regression tests, which is awaiting maintainer review.",
    problem:
      "OpenBoxes had no API for fetching all the roles assigned to a user, and role data in a multi-facility inventory system has to respect facility scope and access control. Changes to a widely used open-source codebase also have to fit its existing architecture and pass maintainer review.",
    solution:
      "Built the endpoint with DTO and mapper layering and role-based access control, so callers can fetch a user's roles and filter them by facility. Covered it with full unit and HTTP integration tests, and worked with maintainers through issue discussion and code review until it was merged as PR #6221.",
    technologies: [
      "Java",
      "Grails",
      "Spring Boot",
      "Hibernate",
      "REST APIs",
      "Role-Based Access Control",
      "Unit & Integration Testing",
      "Security Research",
      "Responsible Disclosure",
    ],
    architecture:
      "The endpoint uses DTO and mapper layering to keep the API response separate from the platform's Java/Grails, Spring Boot and Hibernate domain model, with role-based access control and facility-level filtering applied to the returned roles. It is covered by unit tests and HTTP integration tests.",
    results: [
      "Merged into the OpenBoxes develop branch as PR #6221",
      "Reported a high-severity access-control vulnerability privately through a GitHub Security Advisory and was credited as the reporter",
      "Confirmed the issue with a runtime proof of concept in an isolated, throwaway test environment and documented the root cause",
      "Submitted a patch with regression tests through the advisory's private fork; it is awaiting maintainer review before release",
      "Technical details stay private until a patch is released, in line with coordinated disclosure",
      "Followed the project's contribution and security-disclosure guidelines throughout, collaborating with maintainers via issue discussion and code review",
    ],
    images: [],
    videos: [],
    githubUrl: "https://github.com/openboxes/openboxes/pull/6221",
    openSource: true,
    contributionStatus: "Merged · Security fix in review",
  },
  {
    id: "rust-reference",
    slug: "rust-reference-open-source-contribution",
    title: "The Rust Reference — Open-Source Contribution",
    description:
      "Fixed an inaccuracy in The Rust Reference, the official specification-style documentation of the Rust language maintained by the Rust project. The section on the boolean type claimed that all primitive types implement Clone, Copy, Sized, Send and Sync, which is not true. The pull request resolves the reported issue; a maintainer has reviewed it, the review suggestion is applied, and it is awaiting merge.",
    problem:
      "The rule r[type.bool.traits] began with \"Like all primitives\", but slices and str implement none of Clone, Copy or Sized, and raw pointers implement neither Send nor Sync. A specification-style document has to be precise, because readers and tooling rely on each rule meaning exactly what it says.",
    solution:
      "Checked each listed trait against the primitive types to confirm the counterexamples reported in issue #2408, then opened PR #2411 to correct the rule. Following a maintainer's review, the rule now states only that the boolean type implements these traits, without generalising to all primitives.",
    technologies: ["Rust", "Language Specification", "Technical Writing", "mdBook", "Code Review"],
    results: [
      "Opened PR #2411 to resolve issue #2408 in rust-lang/reference",
      "Applied a maintainer's review suggestion; all CI checks (spec build, style and code tests) pass",
      "Reviewed by a maintainer; review thread resolved and the PR is awaiting merge",
    ],
    images: [],
    videos: [],
    githubUrl: "https://github.com/rust-lang/reference/pull/2411",
    openSource: true,
    contributionStatus: "Reviewed · Awaiting merge",
  },
  {
    id: "home-assistant",
    slug: "home-assistant-android-open-source-contribution",
    title: "Home Assistant Android — Open-Source Contribution",
    description:
      "Fixed 18 lint warnings across the phone app, Wear OS app and shared module of Home Assistant Android, the official Android client for the open-source home-automation platform. Several screens read text in a way that could leave it stale after a configuration change, such as switching the system language; the fixes move them to configuration-aware APIs. A third pull request made three design-preview functions private, as the project's Compose lint rules require, and a fourth made number formatting state its locale explicitly. All four pull requests were approved and merged by maintainers: the app-module fix first, then a follow-up for the Wear OS module that a maintainer suggested, then the preview and locale fixes.",
    problem:
      "The :app and :wear modules had LocalContextGetResourceValueCall lint warnings (8 and 4) where strings were read through LocalContext.current or context.getString(...). That lookup isn't configuration-aware, so displayed text can go stale when the configuration changes, for example when the user switches the system language. The :app module also had 3 ComposePreviewPublic warnings: @Preview functions that were public, although only Android Studio's preview renderer calls them. Finally, 3 DefaultLocale warnings in :app and :common flagged String.format(...) calls that relied on the device's default locale implicitly, so numbers could be written differently depending on the phone's language.",
    solution:
      "In the app module (PR #7879), replaced those reads with LocalResources.current.getString(...), the configuration-aware API already used elsewhere in the module; stringResource() couldn't be used because every call sat inside a LaunchedEffect block or a callback. In the Wear OS module (PR #7895), the slider labels are now read once at composable scope with stringResource(...) and passed into the callbacks, and a lookup inside a sortedBy lambda uses LocalResources. Context was kept only where still needed. In the first PR I had edited the lint baseline by hand, which missed some changes; a maintainer pushed a fix for the app and automotive baselines, and in the Wear OS PR I regenerated the baseline with ./gradlew :wear:updateLintBaseline instead. In PR #8110, the three @Preview functions in ExternalUrlView.kt are now private; nothing else referenced them, so the change has no runtime effect. The baseline was regenerated with ./gradlew :app:updateLintBaseline. In PR #8111, each String.format(...) call now passes a locale explicitly. Following a maintainer's review suggestion, the coordinates in a location notification use Locale.ROOT, so they always use a \".\" decimal separator. The storage-size value keeps Locale.getDefault(), because it feeds a sensor attribute whose existing behaviour the maintainer chose not to change; I offered a follow-up to switch it to a fixed locale.",
    technologies: ["Kotlin", "Jetpack Compose", "Android", "Wear OS", "Android Lint", "Code Review"],
    results: [
      "PR #7879 (app module, 8 warnings): approved by a maintainer and merged into main",
      "PR #7895 (Wear OS module, 4 warnings): opened at the maintainer's suggestion; approved by a maintainer and merged into main",
      "PR #8110 (app module, 3 ComposePreviewPublic warnings): approved by a maintainer and merged into main",
      "PR #8111 (app and common modules, 3 DefaultLocale warnings): revised during maintainer review and merged into main",
      "Part of the project's codebase-wide effort to fix linter warnings (issue #5221)",
    ],
    images: [],
    videos: [],
    githubUrl: "https://github.com/home-assistant/android/pulls?q=is%3Apr+author%3AUsman-Azfar",
    openSource: true,
    contributionStatus: "Merged · 4 PRs",
  },
  {
    id: "hisaab-ai",
    slug: "hisaab-ai",
    title: "Hisaab AI — Bookkeeping That Checks Before It Records",
    description:
      "An AI bookkeeping system for small shops in Pakistan. Owners record sales and credit by WhatsApp voice note or text in Urdu, Roman Urdu, Punjabi or English. Hisaab treats every message as a claim, not a fact: a claim becomes a ledger entry only once evidence supports it.",
    problem:
      "Millions of small shops in South Asia track customer credit (udhaar) in paper books and from memory. AI bookkeeping apps let owners record by voice, but they write down whatever the model hears. A misheard \"500\" becomes \"5,000\", and an owner repeating the same claim three times looks like three confirmations.",
    solution:
      "Hisaab treats every message as a claim, not a fact. A claim becomes a ledger entry only when evidence supports it, such as a payment record, the customer's own confirmation or an answer from the owner. Uncertain entries stay \"provisional\", shown separately from confirmed totals.",
    technologies: [
      "Python",
      "FastAPI",
      "Java 21",
      "Apache Kafka",
      "PostgreSQL",
      "MinIO/S3",
      "Docker",
      "GitHub Actions",
      "pytest",
      "JUnit",
    ],
    architecture:
      "Three services communicate only through Apache Kafka, with contract tests on the event formats: intake, verification and a double-entry ledger. Books are kept in PostgreSQL, original evidence is stored write-once with MinIO object lock, Docker Compose starts everything with one command, and CI runs on GitHub Actions.",
    results: [
      "Intake (Python, FastAPI): a WhatsApp webhook with signature verification. It extracts amounts, parties and dates from Urdu, Roman Urdu, Punjabi and English, and abstains when a field is ambiguous. Original evidence is stored write-once.",
      "Verification (Python): an evidence graph with origin rules. Three messages from the owner about the same fact count as one source, not three. When it needs more information, it asks the owner the question most likely to change the decision.",
      "Ledger (Java 21): double-entry books where invalid states can't be represented. Owners get party, daily and summary reports on WhatsApp.",
      "Synthetic benchmark (real-world pilot pending): across 1,350 held-out synthetic shop timelines, Hisaab posted none of the false claims to the ledger (0% false acceptance), against 8.4% for the same engine when repeated messages count as independent evidence. The cost of this caution is that some true entries stay provisional until more evidence arrives.",
      "Synthetic benchmark: 39% fewer questions to the owner, with no loss of correct entries",
      "Every reported number is tied to a saved run record and re-checked in CI",
      "Research: InformalFinBench, a benchmark of informal-business transactions with conflicting, duplicated and adversarial evidence. A manuscript is in preparation.",
    ],
    roadmap: [
      "Real-shop pilot: onboard the first shops (owner, customers and consent) and collect consented real data after ethics approval",
      "Calibrate the system on consented real data and test question selection with real owners; report real-world results separately from synthetic ones",
      "Research: safety under attack (prompt injection, forged evidence) and a probabilistic model of how sources depend on each other",
      "Product: an LLM-based extractor alongside the rule-based one, better OCR, Punjabi (Shahmukhi) speech recognition, and an app or web view of the books",
      "Long term: a verifiable, portable business record an owner can take to a bank or lender, with every figure backed by evidence",
    ],
    images: [],
    videos: [],
    status: "In progress",
  },
  {
    id: "helmx",
    slug: "helmx",
    title: "HelmX - AI-Powered Smart Helmet for Road Safety",
    description:
      "An integrated motorcycle-safety research project combining inertial crash detection, camera-based drowsiness monitoring, embedded sensors, edge AI, rider alerts, voice interaction, and emergency workflows. Its ecosystem also includes an Android companion for rider analytics and helmet customization, plus a web platform for helmet information, configuration, and Stripe test-mode checkout.",
    problem:
      "Motorcycle safety involves distinct risks and response paths: crashes must be detected from sudden motion, drowsiness from visual and behavioral cues, and riders need timely local alerts even when connectivity is limited. Bringing these capabilities together also means accounting for cameras, sensors, audio, power, communication, and useful companion software.",
    solution:
      "HelmX brings together two separate AI tracks: an inertial crash-detection pipeline and a camera-based drowsiness-monitoring pipeline, designed for edge processing. The broader system design includes embedded sensing, rider alerts, voice interaction, and GPS/GSM emergency messaging. The Android companion is intended for rider analytics and helmet customization; the web platform provides product information, a 3D configurator, and Stripe Checkout in test mode.",
    technologies: [
      "Python",
      "Computer Vision",
      "Temporal AI Models",
      "Raspberry Pi",
      "IMU / GPS / GSM",
      "Android Companion",
      "Next.js",
      "Three.js",
      "Stripe",
    ],
    architecture:
      "Helmet cameras and IR illumination, an MPU-compatible IMU, DHT22 and MQ135 sensors, and GPS/GSM modules connect to a Raspberry Pi-class edge layer. Separate pipelines process inertial crash signals and camera-based drowsiness cues. Rider interaction includes buzzer or vibration alerts, voice cancellation and assistance, and speaker output. BLE/MQTT, emergency messaging, and mobile/web software provide connected workflows. Hardware inventory is a configuration snapshot; it does not establish that every integration is complete or validated end to end.",
    results: [
      "Crash subsystem report: 0.95 ROC-AUC and 0.54 PR-AUC on its held-out test split; external evaluations show generalization limits",
      "Drowsiness monitoring remains exploratory, without a confirmatory performance claim",
      "Web platform includes a 3D helmet configurator and Stripe test-mode checkout; Android companion is intended for analytics and customization",
    ],
    images: [],
    videos: [],
    githubUrl: "https://github.com/Usman-Azfar/HelmX-AI-Powered-Smart-Helmet",
    liveUrl: "https://helmx-silk.vercel.app/",
    featured: true,
  },
  {
    id: "campuscore",
    slug: "campuscore-web",
    title: "CampusCore — Campus Management System",
    description:
      "A three-role campus portal for students, teachers, and administrators, covering academic records, attendance, grading, fees, course requests, announcements, messaging, and support.",
    problem:
      "Campus workflows are often split across disconnected processes for enrollment, attendance, results, fees, and communication. Each role needs the right view of shared academic data, with business rules enforced consistently on the server.",
    solution:
      "Built a Java MVC web application with student, teacher, and administration portals. It supports semester and course management, enrollments and add/drop requests, lecture attendance, grade publishing and transcripts, fee challans, announcements, messaging, and a help desk.",
    technologies: [
      "Java 17",
      "Jakarta Servlets 6",
      "JSP",
      "MySQL 8",
      "JDBC",
      "HikariCP",
      "Apache Tomcat 10.1",
      "Maven",
      "JUnit 5",
    ],
    architecture:
      "Requests pass through authentication and role-authorization filters to servlets, which apply ownership checks and validation before calling JDBC DAOs and MySQL. JSP views render escaped output. Transactions protect multi-row operations such as enrollment changes, attendance and grade saves, and bulk fee challans.",
    results: [
      "Role-based portals with server-enforced academic and access-control rules",
      "Includes a live demo populated with fictional data that resets nightly",
      "JUnit coverage for core academic rules and workflows",
    ],
    images: [],
    videos: [],
    githubUrl: "https://github.com/Usman-Azfar/CampusCore-Web",
    liveUrl: "https://campuscore-web-9ehv.onrender.com/",
  },
  {
    id: "moneymate",
    slug: "moneymate-android",
    title: "MoneyMate — AI-Powered Android Personal Finance App",
    description:
      "A native Android finance app for income, expenses, budgets, and payable or receivable debt, with offline-first Firestore sync, voice-assisted entry, reports, and an app lock.",
    problem:
      "A basic transaction list does not capture debt obligations, budget cycles, or the need to keep recording activity when connectivity drops. Voice entry and AI summaries also need validation and a dependable fallback.",
    solution:
      "Built a Kotlin app with local transaction handling and a replayable queue for Firestore synchronization. It includes an on-device rule-based voice parser, optional Gemini-assisted voice parsing with field validation and fallback, an AI finance advisor grounded in summarized user data, budget alerts, PDF/CSV reports, and PIN/fingerprint app locking.",
    technologies: [
      "Kotlin",
      "Android Views",
      "Firebase Authentication",
      "Cloud Firestore",
      "Google Gemini",
      "Android Speech APIs",
      "Gradle",
    ],
    architecture:
      "The Android app manages finance workflows locally and syncs pending changes to Cloud Firestore through a replayable operation queue when connectivity returns. Voice entry can use a deterministic on-device parser or an optional Gemini parser; model output is schema-checked and validated on-device before it can populate a transaction.",
    results: [
      "Tracks income, expenses, payable debt, and receivable debt with settlement and due-date handling",
      "Offline-first sync with a queued-write fallback",
      "Exports transaction reports as PDF and CSV",
    ],
    images: [],
    videos: [],
    githubUrl: "https://github.com/Usman-Azfar/MoneyMate-Android",
  },
  {
    id: "8086-debugger",
    slug: "8086-register-command-debugger",
    title: "8086 Register Command Debugger",
    description:
      "A machine-level MS-DOS debugger written in 8086 assembly, inspired by DEBUG.COM. It loads a program into an isolated 64 KB segment and can inspect registers, flags, and memory, disassemble code, and single-step real 8086 instructions.",
    problem:
      "Learning low-level debugging requires seeing how instructions change machine state. A simulator can obscure the distinction between emulated behavior and processor execution, while classic DOS tools offer limited guidance and visibility for a learner.",
    solution:
      "Implemented DEBUG-style commands for register and flag inspection/editing, memory dump/edit/fill, hexadecimal arithmetic, and disassembly. The trace command uses the processor Trap Flag to execute one instruction at a time, with breakpoint handling for interrupt instructions. A browser demo runs the DOS executable through DOSBox compiled to WebAssembly.",
    technologies: [
      "8086 Assembly",
      "MS-DOS",
      "JWasm",
      "DOSBox-X",
      "Python",
      "js-dos / WebAssembly",
    ],
    architecture:
      "The DOS program allocates and clears a dedicated 64 KB segment for the debugged program, maintains a register file, and uses DOS interrupt handlers for input, output, and tracing. Trap Flag stepping returns control after each instruction; temporary INT 3 breakpoints handle software interrupts. A Python test harness assembles the program and checks scripted sessions in DOSBox-X.",
    results: [
      "Implements register, flags, memory, trace, and 8086 disassembly commands",
      "Trace executes instructions on the CPU instead of simulating them",
      "Includes a browser-based DOSBox/WebAssembly demo and automated command-session tests",
    ],
    images: [],
    videos: [],
    githubUrl: "https://github.com/Usman-Azfar/8086-assembly-debugger",
    liveUrl: "https://usman-azfar.github.io/8086-assembly-debugger/",
  },
];
// ============================================================================
// FEATURED CERTIFICATION
// ============================================================================
export const featuredCertification: CertificationCredential = {
  title: "AWS Certified Solutions Architect - Associate",
  issuer: "Amazon Web Services",
  label: "International Certification",
  status: "Active",
  activeSince: "2026-06-17",
  expiresOn: "2029-06-17",
  verificationUrl: "https://cp.certmetrics.com/amazon/en/public/verify/credential",
  verificationCode: "b5f73e5355da404ab9fd8a6ce0b69977",
  image: "/documents/certificates/aws-solutions-architect-associate.png",
};

// ============================================================================
// LEADERSHIP & SERVICE
// ============================================================================
export const leadership: LeadershipEntry[] = [
  {
    id: "ta-academics",
    category: "Academics",
    title: "Teaching Assistant — Operating Systems and Data Structures & Algorithms",
    role: "Teaching Assistant · PUCIT",
    date: "12 months",
    description:
      "Mentored students in core systems and DSA concepts through lab support, guided problem-solving, and one-to-one debugging assistance to build stronger academic confidence and implementation skills.",
    peopleImpacted: "160+ students",
    outcome: "Improved students' practical understanding of systems and algorithmic problem-solving.",
  },
  {
    id: "class-rep",
    category: "Academics",
    title: "Class Representative — PUCIT",
    role: "Class Representative",
    date: "PUCIT",
    description:
      "Served as the bridge between students and faculty, helping coordinate academic communication, resolve concerns, and support a smoother learning experience for the class while maintaining an inclusive and responsive student voice.",
    peopleImpacted: "60–70 students",
  },
  {
    id: "aetarix-co-founder",
    category: "Entrepreneurship",
    title: "Co-Founder & Technology Contributor — Aetarix",
    role: "Custom Software & AI Automation Company | Aetarix",
    date: "Early-stage venture",
    description:
      "Co-founded an early-stage technology venture serving three active clients across custom software, AI automation, and digital transformation; driving engineering, system architecture, AI integration, and cloud strategy while translating client needs into production-ready solutions.",
    peopleImpacted: "3 active clients",
  },
  {
    id: "international-sourcing-sales",
    category: "Entrepreneurship",
    title: "International Sourcing & Sales",
    role: "Entrepreneurship",
    date: "1 year",
    description:
      "Sourced products from China for resale in Pakistan, independently managing supplier negotiation, logistics, pricing, and sales while building early entrepreneurial and financial decision-making skills.",
    peopleImpacted: "10+ suppliers · 60+ customers",
  },
  {
    id: "sports-registration",
    category: "Sports Leadership",
    title: "Registration Head — Sports Society",
    role: "Registration Head",
    date: "PUCIT",
    description:
      "Digitized the sports registration process and streamlined participant intake for university sports events, reducing manual overhead and improving efficiency.",
    peopleImpacted: "450+ students · 1,000+ participants",
    outcome: "Improved the registration process and supported higher turnout across events.",
  },
  {
    id: "sports-senior-coordinator",
    category: "Sports Leadership",
    title: "Senior Coordinator — Sports Society",
    role: "Senior Coordinator",
    date: "PUCIT",
    description:
      "Coordinated 8+ team members across 2 major sports events, helping manage planning, communication, and execution under a structured workflow.",
    peopleImpacted: "8+ coordinators · 2 major sports events",
    outcome: "Improved team coordination and event delivery across multiple campus-level activities.",
  },
  {
    id: "community-service",
    category: "Community Service",
    title: "Volunteer Group Lead",
    role: "Volunteer Group Lead",
    date: "Community Service",
    description:
      "Led a 5-member volunteer group delivering life-saving injections to thalassemia patients, running blood donation drives, and providing food and stationery for orphaned children.",
    peopleImpacted: "100+ injections · 150+ orphaned children",
  },
  {
    id: "education-support",
    category: "Community Service",
    title: "Educational Assistance Program",
    role: "Volunteer Group Lead",
    date: "Community Service",
    description:
      "Delivered structured educational assistance as part of a volunteer-led community service initiative, helping students improve academic confidence and continuity in learning.",
    peopleImpacted: "50+ students",
  },
];

// ============================================================================
// ACHIEVEMENTS
// ============================================================================
export const achievements: AchievementsConfig = {
  academic: [
    { label: "1st in BSCS Batch (New Campus)", detail: "PUCIT — CGPA 3.93/4.00" },
    { label: "98.5% in FSc (Pre-Medical)", detail: "1083/1100, among the top 5 in class" },
    { label: "2nd position in district", detail: "Matriculation — 1080/1100 (98.2%)" },
  ],
  competitive: [
    { label: "99.6th percentile, top 0.4% of candidates in Pakistan", detail: "HEC National Skills Competency Test — scored 80/100, ranked 101st of 33,038 nationwide; third-highest score among University of the Punjab candidates", documentUrl: "/documents/NSCT_cropped.pdf" },
    { label: "Top 50 of 15,000", detail: "NSTC-17 Qualifier", documentUrl: "/documents/Stem-ezremove.png" },
    { label: "30th of 208 Teams", detail: "ICPC Regional Programming Contest — Round 1", documentUrl: "/documents/ICPC_2024_Scoreboard.pdf#page=2" },
    { label: "Runner-up", detail: "COMSATS Technoverse'24 Coding Spree Competition", documentUrl: "/documents/Comsats.jpeg" },
    { label: "AI Hackathon Participant", detail: "PF-PUCon'25 — FCIT, University of the Punjab", documentUrl: "/documents/PUCON_2025_AI_Hackathon.jpg" },
    { label: "GenAI Open Agent Hackathon Participant", detail: "GenAI.Works — 22–27 October 2026", documentUrl: "/documents/GenAI_Open_Agent_Hackathon_2026.pdf" },
    { label: "ISSB Qualifier — Air Force", detail: "Qualified for the Air Force selection process through disciplined evaluation and interview stages", documentUrl: "/documents/ISSB_cropped_cropped.pdf" },
  ],
  scholarships: [
    { label: "CM Punjab Honhaar Scholarship", detail: "100% waiver of university fees" },
    { label: "Prime Minister Laptop Scheme", detail: "Latest-generation Lenovo laptop" },
    { label: "Punjab College High Merit Scholarship", detail: "100% waiver of college fees" },
    { label: "Lahore Board Merit / National Talent Scholarship", detail: "Generous stipend for 2 years" },
    { label: "Punjab Benevolent Fund Scholarship", detail: "Generous stipend for 6 years" },
    { label: "Student of the Month for 2 consecutive years", detail: "Monthly stipend for 2 years" },
  ],
  sports: [
    { label: "Wushu", detail: "2nd position, District level", documentUrl: "/documents/Wushu.jpg" },
    { label: "Football", detail: "Two-time winning team, Annual Sports Fiesta" },
    { label: "Cricket", detail: "Runner-up, Winter League" },
    { label: "Foosball", detail: "2nd position, Annual Sports Fiesta" },
    { label: "Handball", detail: "Gold medal, Annual Sports Fiesta" },
    { label: "Badminton", detail: "2nd position, League" },
    { label: "Indoor Games", detail: "Gold medal, Call of Duty Mobile; 2nd position, Ludo; 2nd position, Carrom; prominent positions in Tekken and FIFA across major events such as Annual Sports Fiesta and Winter League" },
  ],
};

// ============================================================================
// ABOUT
// ============================================================================
export const about: AboutConfig = {
  whoIAm:
    "I'm a Software engineer and researcher from Lahore, Pakistan, have completed my BS in Computer Science at PUCIT, University of the Punjab,Lahore and currently working as an Associate Software Engineer at InfoTech Group. I'm drawn to problems where getting the engineering right actually matters to someone's safety or livelihood.",
  whatIBuild:
    "Production backend systems for financial infrastructure, AI-powered automation platforms, and edge AI systems like HelmX—where success isn’t just about model accuracy, but about making intelligence reliable, efficient, and deployable in the real world, even on a tiny footprint.",
  whatIResearch:
    "Trustworthy and dependable AI for safety-critical, edge-deployed systems—building models that remain robust under uncertainty, operate within tight compute and energy budgets, and perform reliably in the complexity of the real world rather than only on clean benchmark data.",
  whyICare:
    "I have seen how deeply people depend on systems they often have little control over—and how quickly things can fall apart when those systems aren’t designed for their reality. I want to build technology that is practical, resilient, and accessible, especially in the places where reliable systems can make the greatest difference.",
  beyondTechnology:
    "Outside of engineering, I’m usually chasing a new view in the north, experimenting with a new cuisine in the kitchen, or finding a competitive game of football or badminton.",
  interests: ["Travelling", "Exploring new places and cultures", "Sports", "Cooking"],
  currently: {
    building: "Production backend systems at InfoTech Group, alongside Aetarix—an early-stage software and AI automation venture I co-founded.",
    researching: "Trustworthy and dependable AI for safety-critical, edge-deployed systems, extending my HelmX thesis work into the broader challenge of reliable AI in the real world.",
  },
};

// ============================================================================
// SOCIAL
// ============================================================================
export const social: SocialConfig = {
  github: "https://github.com/Usman-Azfar",
  linkedin: "https://www.linkedin.com/in/usman-azfar",
  email: person.email,
  cv: person.resumeUrl,
};

// ============================================================================
// FOOTER
// ============================================================================
export const footer: FooterConfig = {
  statement: "I build systems that turn technical ideas into measurable impact.",
  copyrightYear: 2026,
};

// ============================================================================
// AGGREGATE EXPORT
// ============================================================================
export const siteConfig = {
  theme,
  person,
  navigation,
  hero,
  education,
  techStack,
  experience,
  engineeringJournal,
  research,
  publications,
  projects,
  featuredCertification,
  leadership,
  achievements,
  about,
  social,
  footer,
  seo: {
    title: "Usman Azfar — Software Engineer & AI Researcher",
    description:
      "Usman Azfar is a software engineer and AI researcher in Lahore, Pakistan: backend engineer at InfoTech Group, HelmX edge-AI researcher, AWS Certified, PUCIT.",
  },
};

export default siteConfig;
