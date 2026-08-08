export type Mission =
  | { day: number; title: string; passed: true; attempts: number }
  | { day: number; title: string; skipped: true };

export type Candidate = {
  id: string;
  member: {
    name: string;
    jobRole: string;
    yearsExperience: number;
    education: string;
    status: string;
  };
  missions: Mission[];
  commitDays: number;
  missionsCompleted: number;
  missionsFirstTry: number;
};

export const candidates: Candidate[] = [
  {
    id: "c-01",
    member: {
      name: "Aarav Mehta",
      jobRole: "Backend Engineer",
      yearsExperience: 4,
      education: "B.Tech Computer Science",
      status: "Graduated",
    },
    missions: [
      { day: 3, title: "Data Pipelines & Chunking", passed: true, attempts: 1 },
      { day: 5, title: "Vector Databases", passed: true, attempts: 3 },
      { day: 6, title: "Building a RAG Pipeline", passed: true, attempts: 2 },
      { day: 10, title: "Structured Output & Function Calling", passed: true, attempts: 1 },
      { day: 11, title: "Fine-Tuning & Distillation", skipped: true },
      { day: 19, title: "Graph Orchestration", passed: true, attempts: 4 },
      { day: 26, title: "Kubernetes Deployment", passed: true, attempts: 2 },
      { day: 30, title: "Capstone Build", passed: true, attempts: 1 },
    ],
    commitDays: 27,
    missionsCompleted: 7,
    missionsFirstTry: 3,
  },
  {
    id: "c-02",
    member: {
      name: "Sofia Lindqvist",
      jobRole: "ML Engineer",
      yearsExperience: 6,
      education: "MSc Machine Learning",
      status: "Graduated",
    },
    missions: [
      { day: 4, title: "Embeddings from First Principles", passed: true, attempts: 1 },
      { day: 7, title: "Hybrid & Reranked Retrieval", passed: true, attempts: 1 },
      { day: 8, title: "RAG Evaluation", passed: true, attempts: 2 },
      { day: 11, title: "Fine-Tuning & Distillation", passed: true, attempts: 3 },
      { day: 21, title: "Offline Evaluation Harness", passed: true, attempts: 1 },
      { day: 23, title: "Prompt Injection & Security", skipped: true },
      { day: 27, title: "Observability & Monitoring", passed: true, attempts: 2 },
      { day: 31, title: "Capstone Defense", passed: true, attempts: 1 },
    ],
    commitDays: 30,
    missionsCompleted: 7,
    missionsFirstTry: 4,
  },
  {
    id: "c-03",
    member: {
      name: "Diego Ramos",
      jobRole: "Full-Stack Developer",
      yearsExperience: 2,
      education: "Self-taught / Bootcamp",
      status: "Graduated",
    },
    missions: [
      { day: 1, title: "Dev Environment & Tooling", passed: true, attempts: 1 },
      { day: 13, title: "Chat Backend & Streaming", passed: true, attempts: 2 },
      { day: 14, title: "Chat Frontend", passed: true, attempts: 1 },
      { day: 15, title: "Memory & Context Windows", passed: true, attempts: 4 },
      { day: 16, title: "Ship It: Chatbot v1", passed: true, attempts: 2 },
      { day: 19, title: "Graph Orchestration", skipped: true },
      { day: 25, title: "Containerization", passed: true, attempts: 3 },
      { day: 29, title: "Capstone Architecture", passed: true, attempts: 2 },
    ],
    commitDays: 24,
    missionsCompleted: 7,
    missionsFirstTry: 2,
  },
  {
    id: "c-04",
    member: {
      name: "Priya Nair",
      jobRole: "Data Engineer",
      yearsExperience: 5,
      education: "B.E. Information Technology",
      status: "Graduated",
    },
    missions: [
      { day: 3, title: "Data Pipelines & Chunking", passed: true, attempts: 1 },
      { day: 5, title: "Vector Databases", passed: true, attempts: 1 },
      { day: 12, title: "Cost, Latency & Caching", passed: true, attempts: 2 },
      { day: 17, title: "Agent Loops & Tool Use", passed: true, attempts: 3 },
      { day: 20, title: "Model Context Protocol", skipped: true },
      { day: 24, title: "Debugging Non-Determinism", passed: true, attempts: 3 },
      { day: 28, title: "Scaling & Rate Limits", passed: true, attempts: 1 },
      { day: 30, title: "Capstone Build", passed: true, attempts: 2 },
    ],
    commitDays: 29,
    missionsCompleted: 7,
    missionsFirstTry: 3,
  },
  {
    id: "c-05",
    member: {
      name: "Tobias Werner",
      jobRole: "Platform Engineer",
      yearsExperience: 8,
      education: "Dipl.-Ing. Software Engineering",
      status: "Graduated",
    },
    missions: [
      { day: 1, title: "Dev Environment & Tooling", passed: true, attempts: 1 },
      { day: 18, title: "Multi-Agent Systems", passed: true, attempts: 3 },
      { day: 22, title: "Online Eval & Feedback Loops", passed: true, attempts: 2 },
      { day: 25, title: "Containerization", passed: true, attempts: 1 },
      { day: 26, title: "Kubernetes Deployment", passed: true, attempts: 1 },
      { day: 27, title: "Observability & Monitoring", passed: true, attempts: 1 },
      { day: 9, title: "Prompt Engineering Systems", skipped: true },
      { day: 31, title: "Capstone Defense", passed: true, attempts: 2 },
    ],
    commitDays: 31,
    missionsCompleted: 7,
    missionsFirstTry: 5,
  },
  {
    id: "c-06",
    member: {
      name: "Amara Okonkwo",
      jobRole: "AI Product Engineer",
      yearsExperience: 3,
      education: "BSc Software Engineering",
      status: "Graduated",
    },
    missions: [
      { day: 6, title: "Building a RAG Pipeline", passed: true, attempts: 1 },
      { day: 9, title: "Prompt Engineering Systems", passed: true, attempts: 1 },
      { day: 10, title: "Structured Output & Function Calling", passed: true, attempts: 3 },
      { day: 14, title: "Chat Frontend", passed: true, attempts: 1 },
      { day: 17, title: "Agent Loops & Tool Use", passed: true, attempts: 2 },
      { day: 21, title: "Offline Evaluation Harness", passed: true, attempts: 4 },
      { day: 26, title: "Kubernetes Deployment", skipped: true },
      { day: 29, title: "Capstone Architecture", passed: true, attempts: 1 },
    ],
    commitDays: 26,
    missionsCompleted: 7,
    missionsFirstTry: 4,
  },
];
