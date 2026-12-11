import type { CaseStudyData } from "./types";

import overviewImg from "@/assets/case-studies/code2crack/c2c-overview.png";
import showcaseImg from "@/assets/case-studies/code2crack/c2c-showcase.png";
import ariaImg from "@/assets/case-studies/code2crack/c2c-aria.png";
import roadmapsImg from "@/assets/case-studies/code2crack/c2c-roadmaps.png";
import problemsImg from "@/assets/case-studies/code2crack/c2c-problems.png";
import editorImg from "@/assets/case-studies/code2crack/c2c-editor.png";
import tutorialsImg from "@/assets/case-studies/code2crack/c2c-tutorials.png";
import securityImg from "@/assets/case-studies/code2crack/c2c-security.png";

export const code2crackCaseStudy: CaseStudyData = {
  id: "code2crack",
  slug: "code2crack",
  route: "/projects/code2crack",
  name: "Code2Crack",
  liveUrl: "https://code2crack.com/",
  domainDisplay: "code2crack.com",
  category: "AI-Powered EdTech SaaS Platform",
  themeVariant: "code2crack",
  seo: {
    title: "Code2Crack - AI-Powered EdTech SaaS Platform | Sumit Mohan",
    description:
      "Explore Code2Crack, an independently engineered multi-tenant learning platform combining AI-powered assistance, RAG, coding infrastructure, technical roadmaps and performance analytics.",
    canonicalUrl: "https://sumitmohan.com/projects/code2crack",
  },
  hero: {
    statusBadge: "Live Production Platform",
    ownershipBadge: "100% Independent End-to-End Development",
    roleLabel: "Founder | Product Architect | Full-Stack & AI Engineer",
    headline:
      "Engineering an Intelligent Learning Ecosystem for the Next Generation of Developers.",
    subheadline:
      "AI-Powered Multi-Tenant Learning & Developer Ecosystem",
    overview:
      "An independently engineered, full-stack EdTech platform designed to bring structured technical learning, coding practice, performance analytics, dedicated code execution, and AI-powered mentorship into one unified ecosystem.",
    screenshot: {
      src: overviewImg,
      alt: "Code2Crack main landing and platform overview interface",
      caption:
        "Live Code2Crack platform entry showing structured tracks, 5,000+ problems, 100+ tutorials, and 10,000+ learner reach.",
    },
    highlights: [
      "Multi-Tenant SaaS",
      "AI / RAG",
      "OpenAI Embeddings",
      "pgvector",
      "Judge0 on Oracle Cloud",
      "Web + Desktop + Android",
    ],
  },
  ownership: {
    badge: "Independently Conceptualized, Architected, Engineered and Deployed",
    statement:
      "Code2Crack was conceived, designed, built, integrated, deployed, and is actively operated completely independently by me - owning every layer from product roadmap and UI engineering to Supabase databases, AI pipelines, and Oracle Cloud execution servers.",
    role: "Founder | Product Architect | Full-Stack & AI Engineer",
    ownershipModel: "100% Independent End-to-End Ownership",
    responsibilities: [
      "Product conceptualization, domain strategy, and multi-tenant feature roadmap",
      "System architecture across web SPA, Electron 39 desktop lockdown client, and Capacitor Android app",
      "UI/UX engineering with React 18, TypeScript, Tailwind CSS, and interactive Monaco IDE workspaces",
      "Backend API orchestration across 29+ Supabase Deno Edge Functions and PostgreSQL schemas",
      "Database modeling, row-level access policies, and offline IndexedDB persistence (Dexie.js)",
      "ARIA AI mentor integration, context injection, OpenAI Embeddings & pgvector RAG pipeline design",
      "Self-hosted Judge0 compiler deployment and test-case evaluation workflows on Oracle Cloud",
      "Cloudflare frontend hosting, edge bot protection, and Razorpay billing integration",
      "Ongoing production monitoring, audit logging, and live platform maintenance",
    ],
  },
  overview: {
    problemStatement:
      "Technical learners and engineering institutions often juggle fragmented tools: static tutorial blogs on one site, isolated coding judges on another, manual spreadsheet tracking for batches, and generic chatbots with zero awareness of the active problem or syllabus.",
    vision:
      "Unify structured engineering roadmaps, hands-on coding practice, interactive tutorials, real-time analytics, and context-aware AI mentoring inside a multi-tenant platform capable of serving both public learners and white-labeled university campuses.",
    solution:
      "Engineered a unified React + Supabase + Oracle Cloud ecosystem featuring domain-resolved university theming, 5,000+ coding challenges, 100+ tutorials, a dedicated Judge0 execution cluster on Oracle Cloud, TensorFlow.js assessment proctoring, and the ARIA virtual mentor.",
  },
  capabilities: [
    {
      number: "01",
      title: "Multi-Tenant Learning Platform",
      summary:
        "A domain-aware SaaS architecture engineered to power both the flagship Code2Crack portal and white-label university learning portals from a single codebase.",
      highlights: [
        "Hostname-resolved TenantBrandProvider dynamically loads institution logo, palette, contact metadata, and feature flags",
        "TenantFeatureGuard enforces per-organization module toggles (tutorials, question bank, code editor, roadmaps, AI)",
        "Role-based access control separates Platform Admin, scoped Faculty Console (own content metrics), and Learner views",
        "PostgreSQL Row-Level Security (RLS) isolates tenant-scoped tables (tests, test_results, assigned_tests, tutorials)",
        "Centralized administration suite for batch creation, bulk user onboarding, and activity audit logs",
      ],
      technicalDifferentiator:
        "Single-codebase multi-tenancy with dynamic CSS variable branding and PostgreSQL RLS policies on tenant-scoped assessment and curriculum tables, while keeping shared global reference tracks centralized.",
    },
    {
      number: "02",
      title: "End-to-End Technical Learning Roadmaps",
      summary:
        "Structured, milestone-driven learning pathways guiding learners from core programming syntax to distributed systems, competitive algorithms, and production AI.",
      highlights: [
        "Organized tracks spanning Frontend Engineering, Backend & Distributed Systems, Full Stack & DevOps, Agentic AI & ML, SQL Mastery, and DSA Patterns",
        "Topic-wise milestone progression synced with practice problems and interactive tutorials",
        "Searchable track directory with category filtering and completion progress bars",
        "Direct integration between roadmap steps and the interactive coding workspace",
      ],
      screenshot: {
        src: roadmapsImg,
        alt: "Code2Crack Career Roadmaps page displaying SQL Mastery, Agentic AI Mastery, and Full Stack tracks",
        caption:
          "Live Learning Roadmaps interface featuring searchable tracks across SQL, Agentic AI, Full Stack, and DSA.",
      },
    },
    {
      number: "03",
      title: "Real-Time Progress Tracking and Performance Analytics",
      summary:
        "Continuous learner telemetry tracking solved challenges, tutorial completion percentages, test performance, and daily coding streaks.",
      highlights: [
        "Dedicated StudentProgress dashboard monitoring solved problem ratios across difficulty tiers",
        "Tutorial completion percentages and last-viewed quick resume state persisted to user profiles",
        "StreakService daily activity tracking and XP challenge incentives",
        "Faculty and batch-level analytics visualizing test scores, attendance, and proctoring logs",
      ],
      placeholderNote:
        "Authenticated Learner Progress & Batch Analytics screenshots are scoped behind user login; available on request from live production session.",
    },
    {
      number: "04",
      title: "Large-Scale Coding Question Database",
      summary:
        "Curated interview preparation and algorithmic practice bank verified across Code2Crack's public platform catalog.",
      highlights: [
        "5,000+ curated coding problems advertised across the live platform landing experience",
        "Categorized across 14+ core DSA topics including Arrays, Dynamic Programming, Graphs, Trees, Backtracking, and SQL",
        "Difficulty-tiered filtering (Easy, Medium, Hard), acceptance metrics, and Daily Challenge rotation",
        "Dedicated SQL Practice and SQL Challenges powered by in-browser sql.js WebAssembly sessions",
      ],
      screenshot: {
        src: problemsImg,
        alt: "Code2Crack Question Bank showing Daily Challenge and DSA topic filters",
        caption:
          "Code2Crack Question Bank interface with Daily Challenge card, XP rewards, acceptance rates, and DSA topic filters.",
      },
    },
    {
      number: "05",
      title: "Interactive Technical Tutorials",
      summary:
        "Hands-on technical modules extending beyond static markdown documentation into runnable code examples, embedded quizzes, and persistent study notes.",
      highlights: [
        "100+ structured tutorials covering DSA, Generative AI, LangChain, RAG, and core systems",
        "Interactive in-tutorial quizzes (MCQ single/multi, inline and drag-and-drop fill-in-the-blank)",
        "Embedded syntax-highlighted multi-language code blocks with KaTeX mathematical notation and Mermaid diagrams",
        "Floating Study Notes workspace backed by local Dexie IndexedDB and cloud sync",
      ],
      screenshot: {
        src: tutorialsImg,
        alt: "Code2Crack Interactive Tutorials hub showing Data Structures and Algorithms tracks",
        caption:
          "Interactive Tutorials knowledge hub with topic progress tracking and category filtering.",
      },
    },
    {
      number: "06",
      title: "ARIA - AI-Powered Virtual Learning Assistant",
      summary:
        "Code2Crack's dedicated technical mentor embedded directly inside the problem workspace, tutorial reader, and general navigation.",
      emphasis: true,
      highlights: [
        "Real-time Server-Sent Events (SSE) conversational streaming routed through Supabase Edge Functions (chat / groq-chat)",
        "Live context injection feeding active tutorial content or problem statement + user code snippet into mentor prompts",
        "Socratic pedagogical guardrails guiding problem approaches and edge cases without leaking full solutions",
        "Dedicated RAG pipeline integrating Knowledge Sources, Chunking, OpenAI Embeddings, and PostgreSQL pgvector similarity retrieval",
        "Voice mock interview mode utilizing Whisper (whisper-large-v3-turbo) speech-to-text transcription",
      ],
      technicalDifferentiator:
        "Combines authenticated Edge Function rate-limiting (daily quota enforcement in ai_usage), strict Socratic prompt guardrails, and pgvector semantic context retrieval.",
      screenshot: {
        src: ariaImg,
        alt: "Code2Crack interface with the Ask Aria AI mentor drawer open",
        caption:
          "Live Ask Aria assistant drawer integrated directly within the Code2Crack platform header and workspace.",
      },
      flowDiagram: {
        title: "ARIA Dedicated RAG & Mentor Pipeline",
        subtitle: "Context-grounded retrieval and SSE response flow",
        nodes: [
          { label: "Knowledge Sources", detail: "Tutorials, DSA notes & problem specs" },
          { label: "Content Processing", detail: "Markdown normalization & sanitization" },
          { label: "Chunking", detail: "Structured semantic section segmentation" },
          { label: "OpenAI Embeddings", detail: "Dense vector representation" },
          { label: "PostgreSQL pgvector", detail: "Indexed vector storage in Supabase" },
          { label: "Similarity Search", detail: "Vector nearest-neighbor lookup" },
          { label: "Context Retrieval", detail: "Top matching knowledge & active snippet" },
          { label: "LLM Generation", detail: "Streaming Socratic mentor response" },
          { label: "User Interaction", detail: "Markdown + code rendering in ARIA UI" },
        ],
      },
    },
    {
      number: "07",
      title: "Dedicated Coding Execution Infrastructure",
      summary:
        "Remote multi-language compilation and batch test-case grading powered by a dedicated self-hosted Judge0 deployment on Oracle Cloud.",
      emphasis: true,
      highlights: [
        "Self-hosted Judge0 deployment running on Oracle Cloud Infrastructure (judge0.code2crack.com)",
        "Secure Edge Function proxy (run-code) enforcing authentication, input length limits, and dangerous pattern checks",
        "Supports Playground execution and batch test-case evaluation for Python, Java, C++, C, JavaScript, and TypeScript",
        "In-browser Monaco Editor workspace paired with Pyodide and sql.js WASM engines for specialized ML/SQL tracks",
        "Server-side output normalization and comparison engine (outputComparator.ts) with CPU, wall-time, and memory limits",
      ],
      technicalDifferentiator:
        "Dedicated Oracle Cloud Judge0 infrastructure avoids third-party API rate bottlenecks while isolating execution limits per language (e.g., 1GB memory & 15s CPU allowance for Python scientific libraries).",
      screenshot: {
        src: editorImg,
        alt: "Code2Crack Monaco Code Editor workspace with Python 3.10 runtime and Test Cases panel",
        caption:
          "Full-featured Monaco workspace wired to Judge0 remote execution, Test Cases, Custom Input, and Aria AI tabs.",
      },
      flowDiagram: {
        title: "Judge0 Remote Execution Pipeline",
        subtitle: "End-to-end submission, polling, and test-case grading path",
        nodes: [
          { label: "Code2Crack Frontend", detail: "Monaco IDE + language & stdin payload" },
          { label: "Backend / Edge API", detail: "Auth check, input validation & Java class formatting" },
          { label: "Judge0 API", detail: "Single or batch submission enqueueing" },
          { label: "Oracle Cloud Execution", detail: "Self-hosted Judge0 workers with resource limits" },
          { label: "Execution Result", detail: "Stdout, stderr, compile output, time & memory metrics" },
          { label: "User Interface", detail: "Output terminal, test verdict & complexity feedback" },
        ],
      },
    },
    {
      number: "08",
      title: "One-to-One Technical Mentorship & Interview Readiness",
      summary:
        "Integrated placement preparation combining company-specific tracks, automated resume analysis, voice mock interviews, and structured mentorship.",
      highlights: [
        "AI-driven voice mock interviews with adaptive follow-up questions and Whisper transcription",
        "Structured placement hubs covering company prep, HR rounds, and technical cheat sheets",
        "Assessment lockdown player (Electron 39 + TensorFlow.js FaceMesh & COCO-SSD) for verified institutional testing",
        "Cross-platform availability across Web, Electron Desktop, and Capacitor Android",
      ],
      screenshot: {
        src: securityImg,
        alt: "Code2Crack Enterprise Security Whitepaper detailing server-authoritative assessment integrity",
        caption:
          "Assessment security architecture whitepaper documenting server authority, zero-kernel sandboxing, and immutable audit trails.",
      },
    },
  ],
  architecture: {
    conceptualNote:
      "Conceptual 6-layer service architecture reflecting Code2Crack's implemented frontend, Supabase Edge Function boundaries, AI workflows, and Oracle Cloud Judge0 infrastructure.",
    layers: [
      {
        layerNumber: "L1",
        name: "Presentation Layer",
        role: "Multi-platform UI delivery and white-label tenant rendering",
        modules: [
          "React 18 Web App",
          "Monaco Code Workspace",
          "Learner & Progress Dashboards",
          "Tenant Branded Organization Portals",
          "Electron 39 & Capacitor Android Shells",
        ],
      },
      {
        layerNumber: "L2",
        name: "Application Layer",
        role: "Auth, multi-tenancy, access control, and business orchestration",
        modules: [
          "Supabase JWT Authentication",
          "Tenant & Role Resolution (RBAC)",
          "Admin & Faculty Console APIs",
          "Edge Bot Verification",
          "Razorpay Billing & Invoicing",
        ],
      },
      {
        layerNumber: "L3",
        name: "Learning Services",
        role: "Structured curriculum delivery and learner progression telemetry",
        modules: [
          "11+ Career Roadmaps",
          "100+ Interactive Tutorials",
          "Tutorial Quizzes & Study Notes",
          "Streak & Progress Tracking",
          "Batch & Test Analytics",
        ],
      },
      {
        layerNumber: "L4",
        name: "Coding Services",
        role: "Challenge curation, Judge0 execution orchestration, and grading",
        modules: [
          "5,000+ Question Bank & SQL Bank",
          "Edge Function Code Runner (run-code)",
          "Batch Test-Case Output Comparator",
          "SQLite WASM (sql.js) & Pyodide Sandboxes",
          "Static Big-O Complexity & Similarity Checks",
        ],
      },
      {
        layerNumber: "L5",
        name: "AI Services",
        role: "ARIA conversational mentoring, RAG retrieval, and interview simulation",
        modules: [
          "ARIA Virtual Assistant",
          "Dedicated RAG Pipeline",
          "OpenAI Embeddings & pgvector Retrieval",
          "Groq LLM Streaming & Gemini JSON Mode",
          "Whisper STT & TensorFlow.js Proctoring",
        ],
      },
      {
        layerNumber: "L6",
        name: "Infrastructure Layer",
        role: "Cloud hosting, edge delivery, databases, and specialized execution compute",
        modules: [
          "Oracle Cloud Infrastructure",
          "Self-Hosted Judge0 Cluster",
          "Supabase (PostgreSQL, Auth, Edge, Storage)",
          "Cloudflare Pages CDN & Edge Middleware",
          "IndexedDB Offline Queue (Dexie.js)",
        ],
      },
    ],
    workflows: [
      {
        id: "aria-rag",
        title: "ARIA Knowledge & RAG Architecture",
        badge: "AI Pipeline",
        description:
          "How technical doubts and learning context flow from indexed platform knowledge and active editor state through vector similarity search into streamed LLM guidance.",
        steps: [
          {
            step: "01",
            component: "Knowledge Ingestion & Chunking",
            detail:
              "Curated tutorials, DSA notes, and problem specs are normalized and segmented into retrieval chunks.",
          },
          {
            step: "02",
            component: "OpenAI Embeddings & pgvector",
            detail:
              "Processed chunks are embedded using OpenAI embedding models and stored inside PostgreSQL pgvector.",
          },
          {
            step: "03",
            component: "Similarity Search & Active Context",
            detail:
              "User queries retrieve semantically matching context alongside active tutorial or problem code snippets.",
          },
          {
            step: "04",
            component: "Socratic LLM Streaming",
            detail:
              "Authenticated chat Edge Function streams concise, code-formatted Socratic guidance back to ARIA.",
          },
        ],
      },
      {
        id: "judge0-exec",
        title: "Dedicated Judge0 Execution Pipeline",
        badge: "Oracle Cloud",
        description:
          "Server-authoritative compilation and batch test-case verification running on self-hosted Oracle Cloud infrastructure.",
        steps: [
          {
            step: "01",
            component: "Monaco IDE & Payload",
            detail:
              "Learner submits source code, target language ID, and optional custom stdin from the browser.",
          },
          {
            step: "02",
            component: "Supabase Edge Gateway",
            detail:
              "run-code validates user/rate limits, checks code size & patterns, formats Java entry classes, and injects DB test cases.",
          },
          {
            step: "03",
            component: "Oracle Cloud Judge0 Workers",
            detail:
              "Dedicated Judge0 API queues single or batch test submissions with enforced CPU, wall-time, and memory limits.",
          },
          {
            step: "04",
            component: "Grading & Verdict UI",
            detail:
              "Edge comparator grades normalized outputs and streams execution time, memory KB, and test feedback.",
          },
        ],
      },
    ],
  },
  techStack: [
    {
      category: "AI Engineering",
      items: [
        {
          name: "LLM Integration",
          detail: "Groq (openai/gpt-oss-120b) streaming & Gemini structured evaluation",
        },
        {
          name: "Retrieval-Augmented Generation",
          detail: "Dedicated RAG knowledge grounding & live tutorial/code context injection",
        },
        {
          name: "OpenAI Embeddings & pgvector",
          detail: "Semantic vector representation and PostgreSQL similarity retrieval",
        },
        {
          name: "Voice & Vision AI",
          detail: "Whisper STT (whisper-large-v3-turbo) & TensorFlow.js (FaceMesh, COCO-SSD)",
        },
      ],
    },
    {
      category: "Backend & Infrastructure",
      items: [
        {
          name: "Supabase & PostgreSQL",
          detail: "Auth, relational schemas, RLS policies, Storage, and 29+ Deno Edge Functions",
        },
        {
          name: "Oracle Cloud Infrastructure",
          detail: "Dedicated self-hosted Judge0 compiler cluster and execution workers",
        },
        {
          name: "Cloudflare",
          detail: "Frontend CDN delivery, edge middleware, and request verification",
        },
        {
          name: "Judge0 & Execution APIs",
          detail: "Batch test-case runner, output normalization, and resource limit enforcement",
        },
      ],
    },
    {
      category: "Frontend & Product Engineering",
      items: [
        {
          name: "React 18 + TypeScript + Vite 7",
          detail: "Modular SPA with lazy-loaded retry routes and TanStack Query caching",
        },
        {
          name: "Monaco Editor & WASM Sandboxes",
          detail: "VS Code-grade IDE paired with in-browser sql.js (SQLite WASM) & Pyodide",
        },
        {
          name: "Tailwind CSS & shadcn/ui",
          detail: "Responsive design system, Radix primitives, Recharts & ApexCharts analytics",
        },
        {
          name: "Electron 39 & Capacitor 8",
          detail: "Cross-platform Lockdown Browser desktop app and Android mobile client",
        },
      ],
    },
  ],
  challenges: [
    {
      title: "Designing a White-Label Multi-Tenant Learning Platform",
      problem:
        "Supporting both Code2Crack's public developer portal and institutional university portals without maintaining fragmented codebases or leaking tenant configurations.",
      approach:
        "Implemented dynamic hostname resolution at boot combined with feature-flagged UI guards and database-level tenant scoping.",
      implementation:
        "Built TenantBrandContext and useTenant to resolve tenant branding before render, TenantFeatureGuard for feature gates, RBAC gating in AdminLayout, and RLS policies on tenant-owned tables (tests, test_results, assigned_tests, tutorials).",
      outcome:
        "University partners run branded assessment and learning portals seamlessly from one unified deployment.",
    },
    {
      title: "Integrating Dedicated Code Execution Infrastructure",
      problem:
        "Public third-party execution APIs impose strict quotas, high latency, and unpredictable failures when evaluating batch DSA test suites.",
      approach:
        "Provisioned a self-hosted Judge0 deployment on Oracle Cloud fronted by a validating Supabase Edge Function.",
      implementation:
        "Implemented executeSingle and executeBatch in judge0.service.ts with server-side test case hydration from PostgreSQL, Java entry-class auto-formatting, output normalization, and language-aware CPU/memory limits (including higher allowances for Python scientific imports).",
      outcome:
        "Reliable remote code execution and automated batch grading directly controlled under dedicated cloud infrastructure.",
    },
    {
      title: "Building a Context-Aware AI Mentor Without Spoiling Learning",
      problem:
        "Generic chatbots either hallucinate unrelated solutions or dump complete copy-paste answers that undermine algorithmic learning.",
      approach:
        "Engineered ARIA with strict pedagogical guardrails, active workspace context injection, vector retrieval, and daily abuse rate-limits.",
      implementation:
        "Built Chatbot.tsx to pass sanitized problem/tutorial context to the authenticated chat Edge Function, enforced Socratic response rules and 10-prompt daily quotas in PostgreSQL, and connected semantic RAG retrieval.",
      outcome:
        "Learners receive concise, concept-focused hints and snippet feedback directly inside their coding workflow.",
    },
    {
      title: "Ensuring Assessment Continuity Under Unstable Network Conditions",
      problem:
        "Institutional coding exams fail when brief Wi-Fi drops discard candidate answers or client timers are manipulated.",
      approach:
        "Combined server-authoritative timing with offline-first IndexedDB persistence and hardware-aware desktop lockdown.",
      implementation:
        "Integrated Dexie.js offline answer queues (offlineAnswerQueue.ts) with automatic sync on reconnect, plus Electron 39 HMAC attestation and process monitoring.",
      outcome:
        "Resilient assessment delivery across standard browsers, locked-down desktops, and Android devices.",
    },
  ],
  infrastructure: {
    summary:
      "Code2Crack runs across a hybrid architecture combining Cloudflare edge delivery, Supabase managed backend services, and dedicated Oracle Cloud compute for remote code execution.",
    deploymentModel: "Cloudflare Frontend + Supabase Backend + Oracle Cloud Judge0",
    layers: [
      {
        layer: "Frontend Delivery",
        provider: "Cloudflare",
        scope: "Global SPA hosting, edge middleware & bot protection",
        responsibility: "Delivers the React 18 Vite bundle globally with low-latency edge caching and bot verification.",
        iconKey: "cdn",
      },
      {
        layer: "Backend & Data",
        provider: "Supabase",
        scope: "PostgreSQL, Auth, Storage & 29+ Edge Functions",
        responsibility: "Manages users, multi-tenant schemas, RLS policies, AI usage quotas, and API orchestration.",
        iconKey: "db",
      },
      {
        layer: "Code Execution Compute",
        provider: "Oracle Cloud Infrastructure",
        scope: "Self-Hosted Judge0 Deployment",
        responsibility: "Executes user code submissions and batch test suites independently via judge0.code2crack.com.",
        iconKey: "compute",
      },
      {
        layer: "AI & Vector Retrieval",
        provider: "OpenAI Embeddings + pgvector + Groq",
        scope: "RAG Retrieval & LLM Streaming",
        responsibility: "Powers semantic vector similarity search and sub-second SSE responses for ARIA and mock interviews.",
        iconKey: "vector",
      },
    ],
  },
  results: {
    verifiedMetrics: [
      {
        value: "5,000+",
        label: "Curated Problems",
        context: "Categorized across DSA topics, difficulty tiers, and interview patterns",
        source: "Verified on live Code2Crack landing UI",
      },
      {
        value: "100+",
        label: "Interactive Tutorials",
        context: "Covering DSA, AI, GenAI, SQL, and full-stack engineering",
        source: "Verified on live Code2Crack landing UI",
      },
      {
        value: "10,000+",
        label: "Learners Reached",
        context: "Platform learner milestone displayed across landing & portfolio",
        source: "Verified on live Code2Crack landing UI",
      },
      {
        value: "6 + SQL",
        label: "Execution Languages",
        context: "Python, Java, C++, C, JS, TS via Judge0 + in-browser SQLite WASM",
        source: "Verified in run-code/utils.ts & sql.js",
      },
      {
        value: "29+",
        label: "Edge Functions",
        context: "Deno serverless endpoints handling execution, AI, tests & billing",
        source: "Verified in supabase/functions/",
      },
      {
        value: "3 Platforms",
        label: "Multi-Target Client",
        context: "Web SPA, Electron 39 Lockdown Desktop, and Capacitor 8 Android",
        source: "Verified in package.json & MainRoutes.tsx",
      },
    ],
    productionCapabilities: [
      "Live production deployment serving public developers and university tenant portals",
      "Self-hosted Judge0 compilation cluster operated independently on Oracle Cloud",
      "Context-aware ARIA virtual mentor with SSE streaming, Socratic rules, and RAG retrieval",
      "Offline-resilient test persistence via Dexie.js IndexedDB and Vision AI proctoring",
    ],
    verificationNote:
      "All counts above reflect values directly verified in the Code2Crack codebase and rendered landing views. Private database runtime metrics (live organization count, aggregate submission volume, and ARIA session totals) are intentionally omitted rather than estimated.",
  },
  gallery: [
    {
      id: "c2c-home",
      title: "Platform Overview & Value Metrics",
      category: "Product Landing",
      src: overviewImg,
      alt: "Code2Crack main landing view",
      caption:
        "Main Code2Crack web entry displaying core platform metrics (10,000+ Learners, 5,000+ Problems, 100+ Tutorials) and multi-track navigation.",
    },
    {
      id: "c2c-aria",
      title: "ARIA AI Virtual Assistant",
      category: "AI / RAG Mentor",
      src: ariaImg,
      alt: "Ask Aria assistant panel open on Code2Crack",
      caption:
        "Interactive Ask Aria assistant drawer offering platform exploration, concept explanations, DSA study plans, and snippet debugging.",
    },
    {
      id: "c2c-editor",
      title: "Monaco IDE & Judge0 Execution Workspace",
      category: "Code Execution",
      src: editorImg,
      alt: "Code2Crack Monaco editor connected to Python runtime and Test Cases",
      caption:
        "Workspace IDE featuring language/theme switching, Output terminal, Test Cases tab, Custom Input, Problems list, and embedded Aria AI tab.",
    },
    {
      id: "c2c-problems",
      title: "Coding Question Bank & Daily Challenge",
      category: "Practice Ecosystem",
      src: problemsImg,
      alt: "Code2Crack Question Bank with Daily Challenge and DSA topic pills",
      caption:
        "Structured coding bank with Daily Challenge streak XP, acceptance statistics, and topic filters across 14+ DSA categories.",
    },
    {
      id: "c2c-roadmaps",
      title: "Structured Learning Roadmaps",
      category: "Curriculum Tracks",
      src: roadmapsImg,
      alt: "Code2Crack Career Roadmaps page with track cards",
      caption:
        "Category-filtered engineering roadmaps including SQL Mastery, Agentic AI Mastery, and Full Stack Development.",
    },
    {
      id: "c2c-tutorials",
      title: "Interactive Tutorials Hub",
      category: "Technical Learning",
      src: tutorialsImg,
      alt: "Code2Crack Tutorials Hub showing Data Structures and Algorithms modules",
      caption:
        "Modular technical tutorial library with progress bars, duration estimates, and hands-on exercises.",
    },
    {
      id: "c2c-security",
      title: "Assessment Security & Lockdown Architecture",
      category: "Proctoring & Integrity",
      src: securityImg,
      alt: "Code2Crack Enterprise Security Whitepaper view",
      caption:
        "Architecture whitepaper documenting server-authoritative timers, zero-kernel lockdown sandboxing, HMAC attestation, and audit logs.",
    },
    {
      id: "c2c-analytics-placeholder",
      title: "Authenticated Multi-Tenant & Progress Analytics",
      category: "Admin & Learner Analytics",
      alt: "Placeholder for authenticated Code2Crack batch analytics and student progress view",
      caption:
        "Protected behind authenticated student and faculty sign-in; live screenshots can be attached directly from an admin session.",
      placeholder: {
        title: "Authenticated Analytics & Admin Dashboard",
        neededAsset: "src/assets/case-studies/code2crack/c2c-analytics.png",
        description:
          "Capture authenticated StudentProgress (/progress) or BatchAnalytics (/admin/analytics) screenshot after signing in to showcase real-time learner charts and multi-tenant admin tables.",
      },
    },
  ],
  homepageCard: {
    title: "AI-Powered Multi-Tenant Learning & Developer Ecosystem",
    description:
      "An independently engineered EdTech platform integrating structured technical roadmaps, large-scale coding practice, interactive tutorials, AI-powered learning assistance, performance analytics and dedicated code execution infrastructure.",
    ownershipStrip: "Independently Built | End-to-End Ownership | Live Production Platform",
    highlightBadges: [
      "Multi-Tenant SaaS",
      "LLMs & RAG",
      "OpenAI Embeddings",
      "PostgreSQL / pgvector",
      "Judge0",
      "Oracle Cloud",
    ],
    quickMetrics: [
      { label: "Coding Problems", value: "5,000+" },
      { label: "Interactive Tutorials", value: "100+" },
      { label: "Dedicated Execution", value: "Judge0" },
    ],
    coverImage: showcaseImg,
    coverAlt: "Code2Crack visual showcase featuring code execution environment, RAG pipeline nodes, and performance analytics",
  },
  siblingProject: {
    name: "Astromology",
    route: "/projects/astromology",
    tagline: "AI-Powered Astrology & Computational Intelligence Platform",
  },
};
