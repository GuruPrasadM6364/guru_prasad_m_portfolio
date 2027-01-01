/**
 * All portfolio content lives in this one file.
 * Edit the values below; leave a link as "" to hide it.
 */

export const site = {
  name: "Guru Prasad M",
  role: "AI Engineer",
  summary:
    "AIML undergraduate building practical machine learning and computer vision systems, with a strong base in Python and data analysis.",

  // Add your links here
  github: "https://github.com/GuruPrasadM6364",
  linkedin: "https://www.linkedin.com/in/guru-prasad-m-275940330",
  email: "gururprasad123@gmail.com",
  resume: "", // put your PDF at /public/resume.pdf, then set "/resume.pdf"
};

export const about = {
  paragraphs: [
    "I am an Artificial Intelligence and Machine Learning student who enjoys turning data into working systems. My focus is on machine learning, computer vision and data analysis, and I build projects end to end, from data preparation to a usable result.",
    "I am looking for AI Engineer roles, or related positions, where I can contribute to real products and keep learning from experienced teams.",
  ],
  education: {
    institution: "Acharya Institute of Technology",
    degree: "B.E. in Artificial Intelligence and Machine Learning",
    graduation: "2028",
    cgpa: "8.47",
    cgpaNote: "after 4 semesters",
  },
};

export type Project = {
  title: string;
  description: string;
  image?: string; // e.g. "/projects/my-project.png"
  tech: string[];
  github?: string;
  live?: string;
};

// Add projects here. Example:
// {
//   title: "Project name",
//   description: "What it does, and what you built.",
//   image: "/projects/project-name.png",
//   tech: ["Python", "PyTorch", "OpenCV"],
//   github: "https://github.com/...",
//   live: "https://...",
// },
export const projects: Project[] = [
  {
    title: "Autonomous AI Snake — A* Pathfinding & Explainable AI Engine",
    description:
      "Built a zero-input autonomous Snake engine powered by A* pathfinding (Manhattan & Euclidean heuristics) and BFS flood-fill spatial risk analysis.\n\n• Engineered a 6-tier decision hierarchy (Safe Path, Dead-End Avoidance, Tail Following, Open Space Priority, Survival Mode) to prevent self-trapping in dynamic grids.\n• Built a real-time Explainable AI decision log, live survival-probability analytics, and downloadable CSV telemetry in Streamlit.\n• Automated 24/7 cloud availability using a scheduled GitHub Actions + Playwright headless browser workflow.\n\nTech Stack: Python, Streamlit, A* Search, BFS Flood-Fill, GitHub Actions, Playwright",
    image: "/projects/AI-miniproject.png",
    tech: [
      "Python",
      "Artificial Intelligence (AI)",
      "Pathfinding Algorithms",
      "Streamlit",
      "Data Visualization",
    ],
    github: "https://github.com/GuruPrasadM926/AI_Miniproject",
    live: "https://aiminiproject.streamlit.app",
  },
  {
    title: "FinBot — Real-Time AI Trading & Technical Analysis Assistant",
    description:
      "Developed a domain-restricted financial analysis chatbot combining live market data pipelines with Groq-hosted LLMs (Llama 3.3 70B, Mixtral 8x7B).\n\n• Built a cached yfinance data service and technical indicator engine computing RSI (14), MACD, Bollinger Bands, SMA (20/50/200), ATR, and Stochastic %K from historical OHLCV data.\n• Implemented regex + company-to-ticker entity extraction and query intent classification (Price, Technicals, Fundamentals, Options, Macro, Risk) to inject live context into LLM prompts.\n• Enforced strict system-level guardrails and built a live market overview dashboard (SPY, QQQ, DIA, VIX) in Streamlit.\n\nTech Stack: Python, Streamlit, Groq API, Llama 3.3 70B, yfinance, Pandas, NumPy",
    image: "/projects/Ai-Finbot.png",
    tech: [
      "Python",
      "Large Language Models (LLM)",
      "Financial Analysis",
      "Streamlit",
      "Prompt Engineering",
    ],
    github:
      "https://github.com/GuruPrasadM926/AI_CHATBOT-Finance-Trading-and-stock-market-",
    live: "https://aitradingchatbot.streamlit.app",
  },
  {
    title: "AI Hangman — Bayesian Inference & Explainable AI Agent",
    description:
      "Created an interactive reverse-Hangman game where an AI agent deduces user-selected secret words using Bayesian probability updates and real-time LLM reasoning.\n\n• Implemented a Bayesian posterior updating engine combining English letter-frequency priors with dynamic candidate filtering across a 1,000+ word categorized corpus.\n• Integrated Groq (Llama 3.3 70B) to generate concise, turn-by-turn natural language explanations alongside live top-10 posterior probability bar charts.\n• Designed a custom dark-terminal Streamlit interface with dynamic SVG rendering and a full statistical strategy log.\n\nTech Stack: Python, Streamlit, Bayesian Inference, Groq API, Llama 3.3 70B",
    image: "/projects/AI-hangman.png",
    tech: [
      "Python",
      "Statistical Modeling",
      "Artificial Intelligence (AI)",
      "Large Language Models (LLM)",
      "Streamlit",
    ],
    github: "https://github.com/GuruPrasadM926/AI_HANGMAN",
    live: "https://aihangman-project.streamlit.app",
  },
];

export const coreSkills: { group: string; items: string[] }[] = [
  { group: "Languages & Frameworks", items: ["Python","Java","React","FastAPI"] },
  {
    group: "AI & Machine Learning",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Anthropic Claude",
    ],
  },
  { group: "Computer Vision", items: ["Computer Vision", "OpenCV"] },
  {
    group: "Data & Automation",
    items: ["Data Analysis", "Data Science", "Data Visualization", "Robotic Process Automation"],
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  issued?: string;
  image?: string; // e.g. "/certificates/python.png"
  link?: string; // verification link, if any
};

export const certificates: Certificate[] = [
  {
    title: "Claude Academy: AI Fluency: Framework and foundations",
    issuer: "Anthropic",
    issued: "Dec 2026",
    link: "https://academy.claude.com/verify/4b7954fc84a3b1f999f94c5e254d0fa6",
  },
  {
    title: "EY–Microsoft AI Skills Passport",
    issuer: "EY",
    issued: "Nov 2026",
    link: "https://drive.google.com/file/d/11tg6nWgjDheU_bkmZRf6k23ZgR52IJik/view?usp=drivesdk",
  },
  {
    title: "FREE OpenCV Bootcamp",
    issuer: "OpenCV University",
    issued: "Sep 2026",
    link: "https://courses.opencv.org/certificates/1014b77edfdb48929f88250c0d1202ce",
  },
  {
    title: "Introduction to Robotic Process Automation (RPA)",
    issuer: "Infosys Springboard",
    issued: "Mar 2026",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7436061541696774144/",
  },
  {
    title: "Computer Vision 101",
    issuer: "Infosys Springboard",
    issued: "Mar 2026",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7436061037591941120/",
  },
  {
    title: "Introduction to Natural Language Processing",
    issuer: "Infosys Springboard",
    issued: "Mar 2026",
    link: "https://www.linkedin.com/in/guru-prasad-m-275940330/overlay/Certifications/1041124315/treasury/?profileId=ACoAAFNusXkBrfq6C9Qbo2WXiQMx66HNOXd6uIg",
  },
  {
    title: "Introduction to Deep Learning",
    issuer: "Infosys Springboard",
    issued: "Mar 2026",
    link: "https://www.linkedin.com/in/guru-prasad-m-275940330/overlay/Certifications/955120421/treasury/?profileId=ACoAAFNusXkBrfq6C9Qbo2WXiQMx66HNOXd6uIg",
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "Infosys Springboard",
    issued: "Mar 2026",
    link: "https://www.linkedin.com/in/guru-prasad-m-275940330/overlay/Certifications/873390027/treasury/?profileId=ACoAAFNusXkBrfq6C9Qbo2WXiQMx66HNOXd6uIg",
  },
  {
    title: "Introduction to Data Science",
    issuer: "Infosys Springboard",
    issued: "Mar 2026",
    link: "https://www.linkedin.com/in/guru-prasad-m-275940330/overlay/Certifications/872916254/treasury/?profileId=ACoAAFNusXkBrfq6C9Qbo2WXiQMx66HNOXd6uIg",
  },
  {
    title: "Artificial Intelligence Foundations: Machine Learning",
    issuer: "LinkedIn",
    issued: "Oct 2025",
    link: "https://www.linkedin.com/learning/certificates/c7b42a24956ebf2bc67b915de2fef695a85caa27f4328e3318d7d209d46d4679/",
  },
  {
    title: "Intro to Machine Learning",
    issuer: "Kaggle",
    link: "https://www.kaggle.com/learn/certification/guruprasadm6364/intro-to-machine-learning",
  },
  {
    title: "Certificate of Recognition — Outstanding Technical Performance",
    issuer: "Acharya Institute of Technology",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7516514770653503488/",
  },
];

export type Achievement = {
  title: string;
  detail?: string;
  year?: string;
};

export const achievements: Achievement[] = [
  {
    title: "5th Place, MindSprint 2K25",
    detail:
      "Awarded ₹3,000 for a blood donor and volunteer connection application. Served as the backend engineer. Held in PSCMR college of Engineering and TechnologyVijayawada, Andhra Pradesh.",
    year: "December 2025",
  },
  {
    title: "1st Place, Thinkathon",
    detail:
      "Won ₹2,000 at Nitte Meenakshi Institute of Technology, Bengaluru, for problem-solving, creativity, and quick thinking.",
    year: "February 2026",
  },
];
