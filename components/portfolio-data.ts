export const PROFILE = {
  name: "Adarsh Dessai",
  title: "AI Architect — GenAI • RAG • OCR • Azure",
  blurb:
    "Hands-on AI Architect building enterprise-grade GenAI systems: RAG at scale, OCR document AI, and low-latency model serving on Azure/AWS. Product-minded, pre-sales ready, delivery focused.",
  email: "adarsh@manki.ai",
  website: "https://manki.ai",
  location: "India • Hybrid/Remote",
  avatar: "/adarsh-dessai.jpg",
  tags: [
    "GenAI",
    "LLMs (GPT/Llama/Mistral)",
    "RAG",
    "LangChain / LlamaIndex",
    "Azure OpenAI / AI Search",
    "Pinecone / Weaviate / FAISS",
    "FastAPI",
    "MLflow / MLOps",
    "Kubernetes / Terraform",
    "OCR (PaddleOCR) / Transformers",
    "Security & Guardrails",
  ],
  socials: [
    { icon: "Github", label: "GitHub", href: "https://github.com/manki-ai" },
    { icon: "Linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/" },
    { icon: "Globe", label: "Website", href: "https://manki.ai" },
    { icon: "Mail", label: "Email", href: "mailto:adarsh@manki.ai" },
  ] as const,
  philosophy: [
    {
      title: "Architect first, automate fast",
      summary: "Pair blueprinting with working spikes so stakeholders see value within the first week.",
    },
    {
      title: "Secure-by-default GenAI",
      summary: "Guardrails, auditability, and cost controls land in the first iteration—not after launch.",
    },
    {
      title: "Observability as a feature",
      summary: "Eval dashboards, telemetry, and human feedback loops ship alongside the experience.",
    },
  ] as const,
};

export const CASE_STUDIES = [
  {
    title: "Enterprise Knowledge RAG on Azure",
    summary:
      "Azure OpenAI + AI Search with hybrid retrieval, reranking, citations, and Langfuse tracing. p95 < 1.2s @ 15 QPS; ~35% cost reduction via caching & quantized serving.",
    highlights: [
      "Hybrid BM25+embedding, filters by dept & ACL",
      "RAGAS + golden-set evals in CI",
      "Canary rollout + autoscaling on AKS",
    ],
    stack: ["Azure OpenAI", "Azure AI Search", "LangChain", "Langfuse", "AKS", "MLflow"],
  },
  {
    title: "Invoice OCR → ERP Automation",
    summary:
      "PaddleOCR + layout parsing + NER normalization, human-in-loop review, and export to ERP. 95%+ field accuracy on in-house dataset.",
    highlights: [
      "LayoutLMv3-style parsing for tables",
      "Confidence-driven validation rules",
      "Async queues, retries & DLQ",
    ],
    stack: ["PaddleOCR", "Transformers", "FastAPI", "Postgres", "Celery/Redis"],
  },
  {
    title: "LoRA-tuned Summarizer & Classifier",
    summary:
      "Domain-tuned Llama for ticket triage + structured summaries; drift detection & fallback routing to managed models.",
    highlights: [
      "LoRA/PEFT tuning on curated tickets",
      "vLLM serving; response caching",
      "Guardrails for PII & leakage",
    ],
    stack: ["Llama", "PEFT/LoRA", "vLLM", "OpenAI Eval", "LangSmith"],
  },
  {
    title: "Observability & Safety Pack",
    summary:
      "Red-team harness against prompt injection and jailbreaks; PII redaction, quotas, and audit logs with policy gates in CI.",
    highlights: [
      "Threat model & abuse controls",
      "Otel tracing + Langfuse dashboards",
      "CI fail gates on unsafe outputs",
    ],
    stack: ["Langfuse", "OpenTelemetry", "Regex/Rules", "Proxies", "K8s"],
  },
];

export const PROJECTS = [
  {
    name: "Lish OS (AI-native OS)",
    desc: "AI + blockchain trust spine, ghost-mode security, and on-device assistant architecture.",
    stack: ["Android", "Kotlin/Compose", "Rust", "Blockchain"],
  },
  {
    name: "BharatTikTok (iOS/Android)",
    desc: "Short-video platform with Standard/Business modes, gifts & live; modular host-app architecture.",
    stack: ["iOS (Swift)", "Android", "AVPlayer", "FFmpeg"],
  },
  {
    name: "OYO.plus (Hospitality)",
    desc: "Full-stack booking + franchise ops, payment policies, and admin CMS.",
    stack: ["Next.js", "Node", "Prisma", "Postgres", "OCI"],
  },
  {
    name: "Clinic LeadGen (n8n)",
    desc: "High-converting automation for clinics: search intent capture, scoring, CRM push, and WhatsApp drip.",
    stack: ["n8n", "OpenAI", "GHL", "Meta APIs"],
  },
];

export const EXPERIENCE = [
  {
    org: "manki.ai",
    role: "Founder & AI Architect",
    time: "2022 — Present",
    bullets: [
      "Architected multi-product AI stack (RAG, OCR, agents)",
      "Set engineering standards, CI/CD, and SRE runbooks",
      "Pre-sales: solutioning, SoW, ROM estimates"
    ],
  },
  {
    org: "Consulting / Independent",
    role: "AI/ML & Solutions",
    time: "2017 — 2022",
    bullets: [
      "Delivered ML/NLP projects across BFSI/health/e‑commerce",
      "Optimized infra & costs on Azure/AWS/GCP",
    ],
  },
];

export const CERTS = [
  "Azure AI (in-progress)",
  "AWS ML Basics",
  "Google Vertex AI Fundamentals",
];

export const TOOLING_PILLARS = [
  {
    title: "Observability & EvalOps",
    bullets: [
      "Langfuse dashboards with p95 latency, hallucination rate, and guardrail incidents",
      "Golden-set regression evals (RAGAS, custom scoring) wired into CI/CD gates",
      "OpenTelemetry traces stitched across ingestion, orchestration, and inference",
    ],
  },
  {
    title: "Delivery Playbooks",
    bullets: [
      "Terraform + GitHub Actions for reproducible infra in Azure/AWS",
      "Feature flagging and canary rollouts with automatic rollback hooks",
      "Runbooks with MTTR targets, on-call rotations, and chaos drills",
    ],
  },
  {
    title: "Safety & Compliance",
    bullets: [
      "Prompt firewalls, content filters, and red-team harnesses against jailbreaks",
      "PII detection + masking pipelines aligned to SOC2 / GDPR controls",
      "Budget policies with anomaly detection and automated throttling paths",
    ],
  },
] as const;

export const ARCHITECTURE_PLAYBOOKS = [
  {
    id: "rag",
    title: "Enterprise RAG Mesh",
    summary: "Multi-tenant retrieval with adaptive ranking, policy-aware context, and feedback loops.",
    highlights: [
      "Hybrid vector + keyword search with ACL-aware filtering",
      "Reranker ensemble (Cross-Encoders + BGE) tuned to domain metrics",
      "LangSmith/Langfuse eval jobs with drift detection and auto re-index triggers",
    ],
  },
  {
    id: "ocr",
    title: "Document Intelligence Fabric",
    summary: "OCR + layout parsing + human-in-loop adjudication for mission-critical documents.",
    highlights: [
      "GPU-backed PaddleOCR with adaptive thresholding",
      "LayoutLMv3-style region tagging feeding rule-based validators",
      "Queue based exception workflows with reviewer UX and analytics",
    ],
  },
  {
    id: "agents",
    title: "Guardrailed AI Agents",
    summary: "Tool-using assistants spanning search, code, and knowledge bases with deterministic fallbacks.",
    highlights: [
      "ReAct-style planner with tool confidence scoring",
      "Semantic cache and cost-aware router across OpenAI/vLLM endpoints",
      "Safety harness capturing prompts, responses, and post-moderation reasons",
    ],
  },
] as const;

export const SOLUTION_PATTERNS = [
  {
    id: "rag",
    title: "Knowledge RAG Assistant",
    prompt: "Answer knowledge worker queries using enterprise documents.",
    baseWeeks: 6,
    stack: ["Azure AI Search", "LangChain", "Azure OpenAI", "Langfuse", "Redis cache"],
    differentiators: [
      "Adaptive retrieval combining semantic + keyword filters",
      "Continuous eval loop with golden questions and live ratings",
      "Cost guardrails with semantic caching + routing",
    ],
  },
  {
    id: "ocr",
    title: "Document Intake Automation",
    prompt: "Extract structured data from invoices, forms, or KYC packs.",
    baseWeeks: 8,
    stack: ["PaddleOCR", "LayoutLMv3", "FastAPI", "Postgres", "Superset dashboards"],
    differentiators: [
      "Layout-aware parsing with validation policies per field",
      "Reviewer UX and SLA-aware escalation flows",
      "Monitoring on throughput, accuracy, and rework rates",
    ],
  },
  {
    id: "agents",
    title: "Guarded AI Agent Desk",
    prompt: "Automate internal workflows using tool-enabled AI agents.",
    baseWeeks: 7,
    stack: ["OpenAI GPT-4o", "vLLM", "Temporal workflows", "LangGraph", "Azure Monitor"],
    differentiators: [
      "Dynamic tool routing with deterministic fallbacks",
      "Policy engine enforcing compliance and audit logging",
      "User feedback capture for RLHF-style tuning",
    ],
  },
] as const;
