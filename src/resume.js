// Single source of truth for resume content.
// Update this file and both the in-game dialogues and the "Quick Resume" panel change.

export const profile = {
  name: "Kevork Sulahian",
  title: "Staff ML & Physical AI Engineer · AI Researcher",
  location: "Yerevan, Armenia",
  email: "kevorkysulahian@gmail.com",
  links: {
    github: "https://github.com/kevorksulahian",
    linkedin: "https://www.linkedin.com/in/kevorkysulahian/",
    articles: "https://huggingface.co/herooooooooo/activity/articles",
    journey: "https://ml-journey.vercel.app",
    huggingface: "https://huggingface.co/herooooooooo",
  },
  summary:
    "AI researcher and Staff ML engineer delivering end-to-end AI solutions for heavy machinery automation and security, healthcare, finance, safety, and education. Led large-scale LLM pipelines and time-series forecasting tools, helped scale SuperAnnotate from pre-seed to Series B, co-authored an AAAI-accepted paper on LLM safety, and contributed national economic analytics for Armenia's Ministry of Economy.",
};

export const experience = [
  {
    company: "Grid Dynamics",
    role: "Staff ML & Physical AI Engineer",
    dates: "Nov 2025 – Present",
    points: [
      "Led ML models for industrial time-series forecasting and anomaly detection (Python, PyTorch, AWS S3/Lambda/ECS Fargate); built an AI assistant for large-scale energy systems that improved monitoring coverage and cut detection latency.",
      "Built end-to-end ML pipelines with PyTorch, scikit-learn and FastAPI; Dockerized and shipped to AWS via CI/CD; integrated Elasticsearch for indexing and the Google SDK for A2A agent communication.",
      "Led architecture and discovery for an R&D Vision-Language-Action (VLA) initiative for autonomous heavy machinery — data collection, simulation, training, evaluation and NVIDIA Thor edge deployment.",
    ],
  },
  {
    company: "SuperAnnotate",
    role: "Senior ML Solutions Engineer",
    dates: "Jun 2021 – Nov 2025",
    points: [
      "Consulted enterprise clients on building and fine-tuning LLMs, VLMs and agents; designed tailored deep learning pipelines and integrations.",
      "Ran product demos, webinars and conference talks; bridged customers, sales and engineering through pre- and post-sales.",
      "Helped scale the company from pre-seed to Series B.",
    ],
  },
  {
    company: "Algoverse",
    role: "AI Safety Research Fellow",
    dates: "Jul 2025 – Jan 2026",
    points: [
      "Researched LLM benchmark vulnerabilities — testing LLM judges, finding failure modes and robustness to low-cost manipulation.",
      "Published a peer-reviewed paper on these AI-safety vulnerabilities at AAAI.",
    ],
  },
  {
    company: "Ministry of Economy of the Republic of Armenia",
    role: "Data Scientist",
    dates: "Oct 2018 – Jun 2021",
    points: [
      "Built data-driven methodologies and forecasting models on a cloud big-data pipeline to improve economic policy; presented results to ministers and department heads.",
    ],
  },
  {
    company: "Zaka",
    role: "Deep Learning Researcher Intern",
    dates: "Jul 2020 – Sep 2020",
    points: ["Developed AI solutions for industry projects following Agile practices."],
  },
  {
    company: "DataPoint Armenia",
    role: "Mentor",
    dates: "2023 – Jun 2024",
    points: [
      "Mentored K-Minds members on Python and LLM projects, resumes and interviews — leading to several job offers.",
    ],
  },
];

export const education = [
  {
    school: "WorldQuant University",
    degree: "MSc in Financial Engineering",
    dates: "Sep 2022 – Sep 2024",
    link: {
      label: "Capstone: FinMAS, multi-agent LLMs for financial analysis",
      href: "https://kevorksulahian.github.io/FinMas_agentic-llm-for-better-results/",
    },
  },
  {
    school: "American University of Armenia",
    degree: "BS in Computer Science",
    dates: "Sep 2017 – May 2021",
  },
];

export const skills = [
  "Large Language Models",
  "Generative AI",
  "Vision-Language-Action",
  "PyTorch",
  "Python",
  "R",
  "Time-series forecasting",
  "MLOps",
  "AWS",
  "Docker",
  "FastAPI",
  "Elasticsearch",
  "Big Data",
  "Data Engineering",
  "Product demos",
];

export const papers = [
  {
    title: "Gaming the Answer Matcher: Examining the Impact of Text Manipulation on Automated Judgment",
    venue: "AAAI · Algoverse AI Safety Fellowship",
    href: "https://huggingface.co/papers/2601.08849",
    code: "https://github.com/KevorkSulahian/Gaming-the-Answer-Matcher",
    blurb: "Shows that cheap text manipulations can fool LLM answer-matchers and judges on benchmarks like GPQA and MMLU.",
  },
];

export const projects = [
  {
    name: "BEHAVIOR VLA from First Principles",
    href: "https://github.com/KevorkSulahian/behavior-vla-from-first-principles",
    tags: ["VLA", "Robotics", "Course"],
    blurb: "An executable, provenance-first book on vision-language-action robot policies. It reproduces the 1st-place 2025 BEHAVIOR Challenge solution and includes LIBERO experiments.",
  },
  {
    name: "SafeTrace",
    href: "https://github.com/KevorkSulahian/safetrace",
    tags: ["Physical AI", "Safety"],
    blurb: "Runtime safety monitoring and causal evaluation for Physical AI, tested on robot-failure datasets and real excavator recordings.",
  },
  {
    name: "Physical AI scene review",
    href: "https://huggingface.co/spaces/herooooooooo/physical-ai-scene-review",
    tags: ["Annotation", "Depth", "HF Space"],
    blurb: "An annotation and review pipeline for excavator footage, with masks, temporal context, depth and spatial views. Includes an interactive viewer.",
  },
  {
    name: "GeCO OOD reproduction on a VLA",
    href: "https://huggingface.co/spaces/herooooooooo/repro-generative-control-as-optimization",
    tags: ["VLA", "Reproduction", "HF Space"],
    blurb: "Tests the Generative-Control-as-Optimization out-of-distribution detection claim on SmolVLA.",
  },
  {
    name: "LeWAM rich-supervision research",
    href: "https://github.com/KevorkSulahian/lewam_richer",
    tags: ["World models", "JEPA"],
    blurb: "Experiments on corrective supervision for LeWAM, a JEPA-based world-and-action model, with honest negative results.",
  },
  {
    name: "RecursiveSafetyBench",
    href: "https://github.com/KevorkSulahian/RLM_test",
    tags: ["LLM safety", "RAG", "Agents"],
    blurb: "Compares RAG with recursive language models (with and without helpers) under poisoned sources.",
  },
  {
    name: "semantic-ci",
    href: "https://github.com/KevorkSulahian/Operationalizing-Evaluations",
    tags: ["Evals", "CI"],
    blurb: "A deterministic CI runner for LLM outputs: LLM-judge scoring, binary gates, and CI-friendly exit codes.",
  },
  {
    name: "Auto-labeling platform",
    href: "https://github.com/KevorkSulahian/auto-labeling-platform",
    tags: ["Detection", "Ensembles"],
    blurb: "A review-first object-detection labeling pipeline that fuses a six-model ensemble (Grounding DINO, OWLv2, RF-DETR and others) and exports to CVAT.",
  },
  {
    name: "FinMAS",
    href: "https://kevorksulahian.github.io/FinMas_agentic-llm-for-better-results/",
    tags: ["Agents", "Finance"],
    blurb: "Financial analysis with LLM multi-agent systems (CrewAI + LlamaIndex) over news, SEC filings and market data. This was my MSc capstone.",
  },
];

export const articles = [
  { title: "Can an LLM Program the Weights of a LeWAM Robot Policy?", href: "https://huggingface.co/blog/herooooooooo/can-an-llm-program-the-weights-of-a-lewam-robot-po", date: "Nov 2026" },
  { title: "Building richer data for Physical AI", href: "https://huggingface.co/blog/herooooooooo/building-richer-data-for-physical-ai", date: "Oct 2026" },
  { title: "Quantizing CLIP to W4A8 with NVIDIA ModelOpt", href: "https://huggingface.co/blog/herooooooooo/clip-as-w4a8", date: "Jun 2026" },
  { title: "How I Landed Multiple Senior LLM Engineer Offers", href: "https://huggingface.co/blog/herooooooooo/ai-engineer-job-offer", date: "Feb 2026" },
  { title: "Demystifying DeepSeekMath's Data Pipeline: A FastText Reproduction", href: "https://huggingface.co/blog/herooooooooo/demystifying-deepseekmaths-data-pipeline-a-fasttex", date: "Jun 2025" },
  { title: "My Learning Journey: Understanding C", href: "https://huggingface.co/blog/herooooooooo/c-first-project", date: "Mar 2025" },
  { title: "Financial Analysis with LangChain and CrewAI Agents", href: "https://huggingface.co/blog/herooooooooo/financial-analysis-with-langchain-and-crewai", date: "Jun 2024" },
  { title: "Fine-tuning CLIP locally (even if you are GPU poor)", href: "https://huggingface.co/blog/herooooooooo/clip-finetune", date: "Jun 2024" },
  { title: "Job Application Automation with Data Scraping", href: "https://huggingface.co/blog/herooooooooo/automation-job-applications-with-python-and-ollama", date: "May 2024" },
];

const a = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
const btn = (section, label) => `<button class="inline-btn" data-open-resume="${section}">${label}</button>`;

// Keys match the object names in public/map.json ("boundaries" layer).
export const dialogueData = {
  pc: {
    title: "My PC",
    text: `This is where I work. I'm a Staff ML & Physical AI Engineer at Grid Dynamics, working on time-series forecasting, anomaly detection, and a Vision-Language-Action system for autonomous heavy machinery that runs on NVIDIA Thor. My code is on ${a(profile.links.github, "GitHub")} and my models are on ${a(profile.links.huggingface, "Hugging Face")}.`,
  },
  resume: {
    title: "Resume",
    text: `My resume is on the desk. Short version: Grid Dynamics now, 4+ years at SuperAnnotate (pre-seed to Series B) before that, an AAAI paper on LLM safety, and data science at Armenia's Ministry of Economy. You can ${btn("experience", "read the full resume")}, see my ${a(profile.links.linkedin, "LinkedIn")}, or email <a href="mailto:${profile.email}">${profile.email}</a>.`,
  },
  "cs-degree": {
    title: "Degrees",
    text: `My BS in Computer Science from the American University of Armenia hangs on the wall. I also have an MSc in Financial Engineering from WorldQuant University. My capstone was ${a(education[0].link.href, "FinMAS")}, which uses multi-agent LLMs for stock analysis.`,
  },
  projects: {
    title: "Projects",
    text: `Lately I've been building Physical AI: ${a(projects[0].href, "a hands-on book on VLA robot policies")}, ${a(projects[1].href, "SafeTrace")} for robot safety monitoring, and ${a(projects[2].href, "excavator scene review")}. ${btn("projects", "See all projects")}`,
  },
  "sofa-table": {
    title: "Sofa",
    text: `I like to relax here and write about what I'm building. Newest post: ${a(articles[0].href, articles[0].title)}. ${btn("writing", "See all articles")}, or follow my ${a(profile.links.journey, "ML journey")}.`,
  },
  tv: {
    title: "TV",
    text: `Mostly tech YouTube: ${a("https://www.youtube.com/@AndrejKarpathy", "Andrej Karpathy")}, ${a("https://www.youtube.com/@YannicKilcher", "Yannic Kilcher")} and ${a("https://www.youtube.com/@WesRoth", "Wes Roth")}. More in my ${a("https://github.com/KevorkSulahian/ML_journey?tab=readme-ov-file#youtube-videos-and-channels", "list")}.`,
  },
  library: {
    title: "Bookshelf",
    text: `Papers and books. I co-authored ${a(papers[0].href, "Gaming the Answer Matcher")} (AAAI), which shows how LLM judges can be cheaply fooled. I also mentored K-Minds members at DataPoint Armenia. ${btn("research", "See my research")}`,
  },
  bed: {
    title: "Bed",
    text: `My best ideas show up right before I fall asleep. Lately they're about AI safety and robots that operate heavy machinery. If I don't write an idea down, I can't sleep.`,
  },
  exit: {
    title: "Exit",
    text: `Leaving already? Before you go, ${btn("top", "skim my resume")} or say hi at <a href="mailto:${profile.email}">${profile.email}</a>. I'm happy to chat about interesting AI roles.`,
  },
};

const isTouch = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;

export const welcome = {
  title: `Hi, I'm ${profile.name}!`,
  text: `Welcome to my room. I'm an AI researcher and Staff ML & Physical AI engineer. ${isTouch ? "Tap anywhere to walk, and bump into" : "Walk around with WASD, the arrow keys, or by clicking, and bump into"} the labelled objects to learn about me. In a hurry? ${btn("top", "Open the quick resume")} ${isTouch ? "" : "(or press R)."}`,
};
