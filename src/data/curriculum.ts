export type DayType =
  | "SETUP"
  | "BUILD"
  | "AI_CORE"
  | "SHIP_IT"
  | "LEARN"
  | "OPTIMIZE"
  | "CAPSTONE";

export type CurriculumDay = {
  day: number;
  title: string;
  type: DayType;
  tools: string[];
  objectives: string[];
};

export type CurriculumModule = {
  id: number;
  name: string;
  days: CurriculumDay[];
};

export const dayTypeColor: Record<DayType, string> = {
  SETUP: "text-teal",
  BUILD: "text-primary-glow",
  AI_CORE: "text-primary",
  SHIP_IT: "text-ember",
  LEARN: "text-teal",
  OPTIMIZE: "text-ember",
  CAPSTONE: "text-primary-glow",
};

export const curriculum: CurriculumModule[] = [
  {
    id: 1,
    name: "Foundations & Environment",
    days: [
      {
        day: 1,
        title: "Dev Environment & Tooling",
        type: "SETUP",
        tools: ["Git", "uv", "VS Code", "Docker"],
        objectives: [
          "Reproducible Python environments",
          "Branching and PR hygiene",
          "Container basics",
        ],
      },
      {
        day: 2,
        title: "Python for AI Engineers",
        type: "LEARN",
        tools: ["Python", "pydantic", "pytest"],
        objectives: ["Typed data models", "Testing pure functions", "Async I/O basics"],
      },
      {
        day: 3,
        title: "Data Pipelines & Chunking",
        type: "BUILD",
        tools: ["pandas", "unstructured", "tiktoken"],
        objectives: ["Parse messy sources", "Chunking strategies", "Token budgeting"],
      },
      {
        day: 4,
        title: "Embeddings from First Principles",
        type: "AI_CORE",
        tools: ["OpenAI embeddings", "numpy"],
        objectives: ["Vector similarity", "Dimensionality tradeoffs", "Batch embedding"],
      },
    ],
  },
  {
    id: 2,
    name: "Retrieval & RAG",
    days: [
      {
        day: 5,
        title: "Vector Databases",
        type: "AI_CORE",
        tools: ["pgvector", "Qdrant"],
        objectives: ["Index types (HNSW/IVF)", "Metadata filtering", "Recall vs latency"],
      },
      {
        day: 6,
        title: "Building a RAG Pipeline",
        type: "BUILD",
        tools: ["LangChain", "pgvector"],
        objectives: ["Retriever composition", "Context assembly", "Citation of sources"],
      },
      {
        day: 7,
        title: "Hybrid & Reranked Retrieval",
        type: "OPTIMIZE",
        tools: ["BM25", "Cohere rerank"],
        objectives: ["Sparse + dense fusion", "Reranking cost curve", "Chunk overlap tuning"],
      },
      {
        day: 8,
        title: "RAG Evaluation",
        type: "LEARN",
        tools: ["Ragas", "pytest"],
        objectives: ["Faithfulness metrics", "Golden datasets", "Regression gates"],
      },
    ],
  },
  {
    id: 3,
    name: "Prompting & Model Control",
    days: [
      {
        day: 9,
        title: "Prompt Engineering Systems",
        type: "AI_CORE",
        tools: ["OpenAI", "Gemini"],
        objectives: ["System prompt design", "Few-shot selection", "Failure taxonomies"],
      },
      {
        day: 10,
        title: "Structured Output & Function Calling",
        type: "AI_CORE",
        tools: ["JSON schema", "zod", "tool calls"],
        objectives: ["Tool schema design", "Validation & repair loops", "Deterministic parsing"],
      },
      {
        day: 11,
        title: "Fine-Tuning & Distillation",
        type: "OPTIMIZE",
        tools: ["LoRA", "HF PEFT"],
        objectives: ["When not to fine-tune", "Dataset curation", "Eval before/after"],
      },
      {
        day: 12,
        title: "Cost, Latency & Caching",
        type: "OPTIMIZE",
        tools: ["Redis", "prompt caching"],
        objectives: ["Token accounting", "Semantic caching", "Streaming UX"],
      },
    ],
  },
  {
    id: 4,
    name: "Chatbot Product",
    days: [
      {
        day: 13,
        title: "Chat Backend & Streaming",
        type: "BUILD",
        tools: ["FastAPI", "SSE"],
        objectives: ["Session state", "Token streaming", "Backpressure"],
      },
      {
        day: 14,
        title: "Chat Frontend",
        type: "BUILD",
        tools: ["React", "Tailwind"],
        objectives: ["Optimistic UI", "Message virtualization", "Error recovery"],
      },
      {
        day: 15,
        title: "Memory & Context Windows",
        type: "AI_CORE",
        tools: ["summarization", "vector memory"],
        objectives: ["Rolling summaries", "Retrieval-backed memory", "Context pruning"],
      },
      {
        day: 16,
        title: "Ship It: Chatbot v1",
        type: "SHIP_IT",
        tools: ["Docker", "Fly.io"],
        objectives: ["Env config", "Health checks", "Rollback plan"],
      },
    ],
  },
  {
    id: 5,
    name: "Agentic AI",
    days: [
      {
        day: 17,
        title: "Agent Loops & Tool Use",
        type: "AI_CORE",
        tools: ["LangChain"],
        objectives: ["ReAct loop", "Tool error handling", "Loop termination"],
      },
      {
        day: 18,
        title: "Multi-Agent Systems",
        type: "BUILD",
        tools: ["CrewAI"],
        objectives: ["Role decomposition", "Message passing", "Cost blowup control"],
      },
      {
        day: 19,
        title: "Graph Orchestration",
        type: "AI_CORE",
        tools: ["LangGraph"],
        objectives: ["State machines for agents", "Checkpointing", "Human-in-the-loop"],
      },
      {
        day: 20,
        title: "Model Context Protocol",
        type: "LEARN",
        tools: ["MCP"],
        objectives: ["Server/client model", "Resource & tool exposure", "Auth boundaries"],
      },
    ],
  },
  {
    id: 6,
    name: "Evaluation & Safety",
    days: [
      {
        day: 21,
        title: "Offline Evaluation Harness",
        type: "LEARN",
        tools: ["promptfoo", "pytest"],
        objectives: ["Assertion design", "Scoring rubrics", "CI integration"],
      },
      {
        day: 22,
        title: "Online Eval & Feedback Loops",
        type: "OPTIMIZE",
        tools: ["LangSmith"],
        objectives: ["Trace sampling", "Thumbs-data pipelines", "Drift detection"],
      },
      {
        day: 23,
        title: "Prompt Injection & Security",
        type: "LEARN",
        tools: ["guardrails", "allowlists"],
        objectives: ["Untrusted content handling", "Tool permission scoping", "Secret hygiene"],
      },
      {
        day: 24,
        title: "Debugging Non-Determinism",
        type: "OPTIMIZE",
        tools: ["tracing", "seeds"],
        objectives: ["Reproducing failures", "Root-cause isolation", "Regression capture"],
      },
    ],
  },
  {
    id: 7,
    name: "Production Engineering",
    days: [
      {
        day: 25,
        title: "Containerization",
        type: "SHIP_IT",
        tools: ["Docker"],
        objectives: ["Multi-stage builds", "Image size", "Runtime config"],
      },
      {
        day: 26,
        title: "Kubernetes Deployment",
        type: "SHIP_IT",
        tools: ["Kubernetes", "Helm"],
        objectives: ["Probes & limits", "Rolling updates", "Secrets management"],
      },
      {
        day: 27,
        title: "Observability & Monitoring",
        type: "OPTIMIZE",
        tools: ["OpenTelemetry", "Grafana"],
        objectives: ["Trace spans for LLM calls", "SLOs", "Alerting on quality"],
      },
      {
        day: 28,
        title: "Scaling & Rate Limits",
        type: "OPTIMIZE",
        tools: ["queues", "Redis"],
        objectives: ["Queue backpressure", "Provider failover", "Graceful degradation"],
      },
    ],
  },
  {
    id: 8,
    name: "Capstone",
    days: [
      {
        day: 29,
        title: "Capstone Architecture",
        type: "CAPSTONE",
        tools: ["diagrams", "ADRs"],
        objectives: ["Tradeoff documentation", "Failure modes", "Scope control"],
      },
      {
        day: 30,
        title: "Capstone Build",
        type: "CAPSTONE",
        tools: ["full stack"],
        objectives: ["End-to-end agent", "Evals in CI", "Deployed demo"],
      },
      {
        day: 31,
        title: "Capstone Defense",
        type: "CAPSTONE",
        tools: ["presentation"],
        objectives: ["Explain design decisions", "Defend tradeoffs", "Own the gaps"],
      },
    ],
  },
];

export const allDays: CurriculumDay[] = curriculum.flatMap((m) => m.days);

export function dayById(day: number): CurriculumDay | undefined {
  return allDays.find((d) => d.day === day);
}
