export interface ExternalLink {
  label: string;
  href: string;
  kind?: "code" | "slides" | "report" | "external" | "course";
}

export interface FocusItem {
  id: string;
  kicker: string;
  title: string;
  status: string;
  description: string;
  links?: ExternalLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  context?: string;
  date: string;
  kind: "research" | "work" | "engineering";
  description: string[];
  links?: ExternalLink[];
}

export interface ProjectItem {
  title: string;
  tag: string;
  description: string;
  tech: string[];
  links: ExternalLink[];
  highlight?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export const SITE = {
  title: "Ali Javani | AI Researcher & Engineer",
  shortTitle: "Ali Javani",
  description:
    "AI Researcher & Engineer (M.Sc. IASD, Université Paris Dauphine – PSL) specializing in Large Language Models, Reinforcement Learning, Imitation Learning, and ML Systems.",
  url: "https://alijavani.vercel.app",
  email: "aj.ali.javani@gmail.com",
  github: "https://github.com/AliJavanJ1",
  linkedin: "https://www.linkedin.com/in/ali-javani-aj/",
  availability: "Open to LLM & RL research and engineering roles",
} as const;

export const HERO = {
  kicker: "ALI JAVANI",
  headlineTop: "AI Researcher &",
  headlineBottom: "Engineer.",
  summaryPrefix: "Completed my M.Sc. in Artificial Intelligence (IASD) at ",
  summarySchool: "Université Paris Dauphine – PSL",
  summarySuffix:
    " as a PRAIRIE Excellence Scholar. Focused on Large Language Models, Reinforcement Learning, Imitation Learning, and high-performance ML systems.",
  latestLabel: "Now:",
  latestText:
    "Just finished my M.Sc. in AI — now auditing Stanford CS336 while looking for my next role in LLMs and RL.",
} as const;

export const CURRENT_FOCUS: FocusItem[] = [
  {
    id: "defense",
    kicker: "Finished",
    title: "Completed My M.Sc.",
    status: "Oct 2026",
    description:
      "Finished my M.Sc. at PSL-Dauphine with my final memoir presentation on imitation learning.",
    links: [
      {
        label: "Full Details",
        href: "#experience",
        kind: "external",
      },
      {
        label: "Live Slides",
        href: "https://alijavanj1.github.io/il-memoir-presentation/",
        kind: "slides",
      },
    ],
  },
  {
    id: "cs336",
    kicker: "Learning",
    title: "Stanford CS336",
    status: "Assignment 1",
    description:
      "Auditing Language Modeling from Scratch—extensive hands-on assignments across every step of LLM development. Just forked Assignment 1.",
    links: [
      {
        label: "CS336 Course",
        href: "https://cs336.stanford.edu/",
        kind: "course",
      },
    ],
  },
  {
    id: "roles",
    kicker: "Job Search",
    title: "LLM & RL Roles",
    status: "Open to Work",
    description:
      "Looking for research or engineering roles combining what I built in my Master's with what I'm learning in CS336.",
    links: [
      {
        label: "Get in Touch",
        href: "mailto:aj.ali.javani@gmail.com",
        kind: "external",
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "memoir",
    role: "M.Sc. Research Memoir — Imitation Learning & Behavior Foundation Models",
    organization: "Université Paris Dauphine – PSL",
    context: "Supervisor: Prof. Olivier Cappé",
    date: "Oct 2025 — Oct 2026",
    kind: "research",
    description: [
      "Unified reward-free occupancy matching (f-IRL, f-PG) and Forward–Backward (FB) models (ER_FB, DM_FB); resolved 20+ literature discrepancies and derived exact discounted f-PG causal gradients.",
      "Proved a finite-rank obstruction (d < rank P̃) barring exact rank-16 FB in 40/49-state mazes, established softmax temperature bounds replacing greedy optimality, and proved the DM_FB loss expansion holds without greediness.",
      "Benchmarked f-PG vs. FB across finite and continuous mazes, explaining their failure modes via rank limits, DM_FB objective–policy divergence, KDE wall leakage, and Gram collapse.",
      "Built a reproducible PyTorch pipeline (165 runs, 366 tests) with 62 provenance audit rules (31,749 automated checks; 0 errors) & claim checks.",
    ],
    links: [
      {
        label: "Report",
        href: "https://github.com/AliJavanJ1/il-memoir-reproduction/blob/main/report/report.pdf",
        kind: "report",
      },
      {
        label: "Code",
        href: "https://github.com/AliJavanJ1/il-memoir-reproduction",
        kind: "code",
      },
      {
        label: "Live Slides",
        href: "https://alijavanj1.github.io/il-memoir-presentation/",
        kind: "slides",
      },
      {
        label: "Slides Repo",
        href: "https://github.com/AliJavanJ1/il-memoir-presentation",
        kind: "code",
      },
    ],
  },
  {
    id: "cern",
    role: "Research Intern — Quantized ML on FPGA for High Energy Physics",
    organization: "CERN",
    context: "Geneva, Switzerland",
    date: "July 2025 — Sept 2025",
    kind: "research",
    description: [
      "Engineered a mixed-precision Autoencoder for the LHCb PicoCal calorimeter, compressing signal pulses from 32 samples to 2 latents (16x compression).",
      "Deployed Quantization-Aware Training (QAT) via QKeras and hls4ml onto radiation-hardened FPGAs achieving O(10) ns inference latency.",
      "Resolved 'Dying ReLU' collapse in narrow bottlenecks, cutting encoder size by 4x (75%) with zero accuracy loss.",
    ],
  },
  {
    id: "risklab",
    role: "Research Assistant — Machine Learning in Finance",
    organization: "RiskLab – University of Toronto",
    context: "Supervisor: Prof. Hamid Arian",
    date: "Dec 2023 — Jun 2024",
    kind: "research",
    description: [
      "Explored stability selection and ensemble feature importance methodologies for financial time-series data labeling and feature engineering.",
      "Evaluated VIX-driven conditional correlations via Generalized Random Forests to reduce portfolio volatility relative to Fama-French factor baselines.",
      "Contributed to the RiskLabAI (PyPI) open-source library implementing Lopez de Prado's financial ML algorithms.",
    ],
  },
  {
    id: "wave",
    role: "Co-Founder & Quantitative Researcher",
    organization: "Wave Technologies",
    context: "Isfahan, Iran",
    date: "Sept 2021 — Nov 2022",
    kind: "work",
    description: [
      "Architected a distributed PyTorch training platform featuring checkpointing, crash recovery, versioned logging, and multi-GPU parallelism.",
      "Built Transformer, LSTM, and Autoencoder forecasting pipelines with custom evaluation metrics and dynamic/static portfolio optimization.",
      "Engineered a low-latency Python–MQL bridge with caching acceleration for strategy backtesting and live execution.",
    ],
  },
  {
    id: "divar",
    role: "Back-end Developer Intern",
    organization: "Divar",
    context: "Tehran, Iran",
    date: "Jun 2021 — Sept 2021",
    kind: "engineering",
    description: [
      "Developed Python/Django microservices for authentication, job matching, and recommendation filtering on the Jobs-Portal backend.",
      "Containerized workflows with Docker and Kubernetes, integrated Redis/Celery async task queues, and built mocked CI/CD unit tests.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Imitation Learning Memoir & Slides",
    tag: "M.Sc. Memoir",
    highlight: true,
    description:
      "Open-source reproduction codebase, Slidev presentation deck, and written report from my M.Sc. research on imitation learning.",
    tech: ["Python", "PyTorch", "Reinforcement Learning", "Slidev"],
    links: [
      {
        label: "Report",
        href: "https://github.com/AliJavanJ1/il-memoir-reproduction/blob/main/report/report.pdf",
        kind: "report",
      },
      {
        label: "Code",
        href: "https://github.com/AliJavanJ1/il-memoir-reproduction",
        kind: "code",
      },
      {
        label: "Live Slides",
        href: "https://alijavanj1.github.io/il-memoir-presentation/",
        kind: "slides",
      },
      {
        label: "Slides Repo",
        href: "https://github.com/AliJavanJ1/il-memoir-presentation",
        kind: "code",
      },
    ],
  },
  {
    title: "WeCare Recommender Systems",
    tag: "#1 Ranked · M2 2025",
    highlight: true,
    description:
      "Ranked #1 among M2 IASD teams. Ensembled matrix completion models combining Neural Collaborative Filtering (NeuMF), Deep-MF, bias-aware ALS, and Graph Neural Networks (GCN/GAT).",
    tech: ["PyTorch", "GNNs", "NeuMF", "ALS", "Collaborative Filtering"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/AliJavanJ1/wecare-2025-recommender-systems",
        kind: "code",
      },
      {
        label: "Leaderboard",
        href: "https://www.lamsade.dauphine.fr/~testplatform/prds-a1/results/2025102202.html",
        kind: "external",
      },
    ],
  },
  {
    title: "Nucleus Sampling LLM Engine",
    tag: "LLM Inference",
    description:
      "Replication of 'The Curious Case of Neural Text Degeneration'. Built a custom decoding engine using Hugging Face Transformers to benchmark top-p, top-k, and beam search on Qwen and GPT-2 with KV caching.",
    tech: ["Python", "Hugging Face", "Qwen / GPT-2", "KV Caching"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/AliJavanJ1/nucleus-sampling-llm-project-iasd-2025",
        kind: "code",
      },
    ],
  },
  {
    title: "Agentic Zork",
    tag: "LLM Agents",
    description:
      "An autonomous LLM agent applying the ReAct reasoning-and-acting loop to explore, map state transitions, and solve classic text-based adventure environments.",
    tech: ["Python", "LangChain", "LLMs", "ReAct", "RL Environments"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/AliJavanJ1/agentic-zork",
        kind: "code",
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "theory",
    title: "LLM, RL & Research",
    skills: [
      "Large Language Models",
      "Reinforcement Learning",
      "Imitation Learning (f-PG, f-IRL)",
      "Forward–Backward Models",
      "Self-Supervised Learning",
      "Decoding & KV Caching",
    ],
  },
  {
    id: "dl",
    title: "Deep Learning & Scientific",
    skills: [
      "PyTorch",
      "Hugging Face Transformers",
      "TensorFlow",
      "Keras",
      "QKeras",
      "Scikit-Learn",
      "NumPy / SciPy / Pandas",
      "Weights & Biases",
    ],
  },
  {
    id: "mlsys",
    title: "ML Systems & Infrastructure",
    skills: [
      "Quantization (QAT)",
      "hls4ml (FPGA)",
      "Distributed Multi-GPU Training",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Git",
      "Linux",
    ],
  },
  {
    id: "engineering",
    title: "Languages & Data Systems",
    skills: [
      "Python",
      "C / C++",
      "SQL",
      "Bash",
      "Django",
      "PostgreSQL",
      "Redis",
    ],
  },
];
