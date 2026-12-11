import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Database,
  Cpu,
  ShieldCheck,
  Zap,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Compass,
  Layers,
  ChevronRight,
  Terminal,
  CheckCircle2,
} from "lucide-react";
import { SegmentedTabs, StatusPill } from "@/components/ui/tactile-primitives";

interface PipelineStep {
  title: string;
  description: string;
  highlights: string[];
  icon: typeof Code2;
  tech: string;
}

interface OutputBlock {
  heading: string;
  lines: string[];
}

interface PipelineScenario {
  id: string;
  label: string;
  url: string;
  visitLabel: string;
  pipelineLabel: string;
  tagline: string;
  techStack: string;
  query: string;
  steps: PipelineStep[];
  resultBadge: string;
  resultLabel: string;
  resultBlocks: OutputBlock[];
}

const scenarios: PipelineScenario[] = [
  {
    id: "code2crack",
    label: "Code2Crack",
    url: "https://code2crack.com/",
    visitLabel: "Visit Platform",
    pipelineLabel: "4-Stage Engineering Pipeline",
    tagline:
      "AI-Powered Multi-Tenant Learning, Assessment & Code Execution Platform",
    techStack: "React 18 · Electron 39 · Capacitor 8 · Supabase",
    query:
      "Execute a multi-language coding challenge, analyze algorithmic complexity, verify examination integrity and generate contextual AI-powered learning hints.",
    steps: [
      {
        title: "Multi-Language Code Execution",
        description:
          "Execute and evaluate programming solutions through an integrated coding environment.",
        highlights: [
          "Monaco Editor",
          "Multi-language execution",
          "Pyodide for Python workloads",
          "WASM-powered SQL execution",
          "Algorithm complexity analysis",
        ],
        icon: Code2,
        tech: "Monaco · Pyodide · WASM",
      },
      {
        title: "Vision-Based AI Proctoring",
        description:
          "Intelligent examination monitoring using computer vision and real-time behavioral signals.",
        highlights: [
          "TensorFlow.js and FaceMesh",
          "Head-pose estimation",
          "Facial and lip-movement analysis",
          "Object detection for prohibited devices",
          "Suspicion scoring",
        ],
        icon: ShieldCheck,
        tech: "TensorFlow.js · FaceMesh · COCO-SSD",
      },
      {
        title: "LLM & Real-Time Voice Intelligence",
        description:
          "AI-powered assistance combining large language models and voice processing.",
        highlights: [
          "Groq-hosted LLM integration",
          "GPT-OSS-120B inference",
          "Whisper speech-to-text",
          "Voice-enabled interactions",
          "Contextual Socratic learning assistance",
          "Adaptive request handling",
        ],
        icon: Cpu,
        tech: "Groq · GPT-OSS-120B · Whisper",
      },
      {
        title: "Multi-Tenant & Offline-First Architecture",
        description:
          "A flexible application architecture supporting multiple organizations and resilient examination workflows.",
        highlights: [
          "Multi-tenant branding and configuration",
          "Organization-aware application experiences",
          "Desktop process monitoring",
          "IndexedDB-based offline persistence",
          "Data continuity workflows",
        ],
        icon: Layers,
        tech: "Supabase · Electron · Dexie.js",
      },
    ],
    resultBadge: "Execution Result",
    resultLabel: "Illustrative Runtime Output",
    resultBlocks: [
      {
        heading: "Algorithm Analysis",
        lines: [
          "Complexity Analysis: O(2\u207f) baseline detected.",
          "Optimization Insight: Overlapping subproblems identified. Dynamic programming recommended.",
        ],
      },
      {
        heading: "Examination Monitoring",
        lines: [
          "Proctoring Risk Score: 0/100",
          "Status: No suspicious signals detected.",
        ],
      },
    ],
  },
  {
    id: "astromology",
    label: "Astromology",
    url: "https://astromology.com/",
    visitLabel: "Visit Astromology",
    pipelineLabel: "4-Stage AI Intelligence Pipeline",
    tagline:
      "Tara AI - Intelligent Vedic Astrology Assistant with Computational Grounding & Hybrid RAG",
    techStack: "React 18 · Supabase · pgvector · Deno Edge · i18next",
    query:
      "Analyze the birth chart, planetary periods and transits, and numerology profile to generate personalized, context-aware career insights.",
    steps: [
      {
        title: "Cosmic Data & Computational Grounding",
        description:
          "A domain-specific computational layer that establishes structured astrological and numerological context before AI interpretation.",
        highlights: [
          "Swiss Ephemeris integration",
          "Vedic D1, D9 and D10 chart calculations",
          "Vimshottari Dasha timelines",
          "Planetary transit (Gochar) calculations",
          "36-Guna compatibility matching",
          "Chaldean and Pythagorean numerology",
        ],
        icon: Compass,
        tech: "Swiss Ephemeris · Domain Calculation Engines",
      },
      {
        title: "OpenAI Embeddings & Semantic Processing",
        description:
          "A semantic processing layer that transforms domain knowledge into searchable vector representations and prepares user queries for contextual retrieval.",
        highlights: [
          "OpenAI text-embedding-3-small",
          "1,536-dimensional vector embeddings",
          "L2-normalized vector representations",
          "Query reformulation and decomposition",
          "Domain-aware intent routing",
          "LRU embedding cache",
        ],
        icon: Brain,
        tech: "OpenAI · 1536-Dimensional Embeddings",
      },
      {
        title: "pgvector Hybrid RAG & Retrieval",
        description:
          "A dedicated retrieval architecture combining semantic similarity and lexical relevance to retrieve domain-specific knowledge.",
        highlights: [
          "PostgreSQL and Supabase pgvector",
          "Vector similarity search",
          "Hybrid lexical and semantic retrieval",
          "Reciprocal Rank Fusion (RRF)",
          "Cohere Rerank v3.5",
          "Metadata-based filtering",
          "Classical knowledge-source grounding",
        ],
        icon: Database,
        tech: "Supabase pgvector · RRF · Cohere Rerank",
      },
      {
        title: "Real-Time AI Streaming & Validation",
        description:
          "An AI orchestration layer that combines computational context and retrieved knowledge to generate grounded, personalized responses.",
        highlights: [
          "Deno Edge Functions",
          "Groq-hosted LLM inference",
          "Gemini model integration",
          "Server-Sent Events (SSE) streaming",
          "Deterministic chart-context injection",
          "Post-generation grounding validation",
          "English and Hindi response generation",
        ],
        icon: Zap,
        tech: "Deno Edge · Groq · Gemini · SSE",
      },
    ],
    resultBadge: "Execution Result",
    resultLabel: "Illustrative Runtime Output",
    resultBlocks: [
      {
        heading: "Chart Context",
        lines: [
          "Verified Computational Context: Capricorn Ascendant | Saturn Mahadasha | Mercury Antardasha",
          "Knowledge Grounding: Five-domain hybrid retrieval.",
        ],
      },
      {
        heading: "Transit Analysis",
        lines: [
          "Personalized Astrological Insight: 10th-house transit analysis with career and professional development context.",
          "Context Validation: Computed astronomical data.",
        ],
      },
    ],
  },
];

export const InteractiveHeroPipeline = () => {
  const [activeTab, setActiveTab] = useState<string>("code2crack");
  const currentScenario =
    scenarios.find((s) => s.id === activeTab) || scenarios[0];

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="tactile-card card-topline-gold rounded-3xl overflow-hidden">
        {/* Top Console Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-7 py-3.5 sm:py-4 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
          <SegmentedTabs
            items={scenarios.map((s) => ({ id: s.id, label: s.label }))}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="arch-pipeline-tab"
            tone="gold"
          />

          <div className="flex items-center gap-2.5 sm:gap-3 ml-auto">
            <StatusPill tone="emerald" pulse className="hidden sm:inline-flex">
              Live in Production
            </StatusPill>
            <a
              href={currentScenario.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/55 dark:ring-white/5 bg-[var(--surface-card)] text-xs font-semibold text-foreground hover:bg-[var(--surface-recessed)] hover:border-[var(--status-emerald-ink)]/55 transition-colors"
            >
              <span>{currentScenario.visitLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5 ink-emerald" />
            </a>
          </div>
        </div>

        {/* Console Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScenario.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="p-4 sm:p-7 md:p-8 space-y-6"
          >
            {/* Stack Metadata + Main Heading */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] sm:text-xs font-mono font-semibold text-muted-foreground tracking-wide">
                  {currentScenario.techStack}
                </span>
                <span className="text-[10.5px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.12em] ink-emerald">
                  {currentScenario.pipelineLabel}
                </span>
              </div>
              <h3 className="font-heading text-xl sm:text-2xl md:text-[1.75rem] font-semibold text-foreground tracking-[-0.02em] leading-snug">
                {currentScenario.tagline}
              </h3>
            </div>

            {/* Input Prompt Bar */}
            <div className="rounded-2xl tactile-inset px-4 py-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-2 shrink-0">
                <Terminal className="w-3.5 h-3.5 ink-emerald" />
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] ink-emerald font-mono">
                  Input
                </span>
              </div>
              <div className="hidden sm:block h-4 w-px bg-[var(--surface-border-strong)] shrink-0" />
              <p className="text-xs sm:text-[13.5px] text-foreground/90 leading-relaxed font-medium">
                {currentScenario.query}
              </p>
            </div>

            {/* Pipeline Flow Section Divider */}
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-[var(--surface-border)]" />
              <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Pipeline Execution Flow
              </span>
              <div className="h-px flex-1 bg-[var(--surface-border)]" />
            </div>

            {/* 4-Stage Pipeline Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-0">
              {currentScenario.steps.map((step, idx) => {
                const StepIcon = step.icon;
                const isLast = idx === currentScenario.steps.length - 1;
                const stageProgress = (idx + 1) * 25;
                return (
                  <div
                    key={`${currentScenario.id}-${idx}`}
                    className="flex items-stretch min-w-0"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.06, duration: 0.3 }}
                      className="group luminous-sheen flex flex-col flex-1 min-w-0 rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/55 dark:ring-white/5 bg-[var(--surface-canvas)] hover:bg-[var(--surface-card)] hover:border-[var(--status-emerald-ink)]/60 p-4 sm:p-5 transition-all duration-200 hover:-translate-y-1 shadow-xs hover:shadow-md"
                    >
                      {/* Top Icon + Stage Counter */}
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <div className="w-9 h-9 rounded-xl tactile-inset flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <StepIcon className="w-4 h-4 ink-emerald" />
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full pill-stone text-[10.5px] font-mono font-semibold tabular-nums">
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: "var(--status-emerald-ink)" }}
                          />
                          0{idx + 1}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h4 className="font-heading text-base font-bold text-foreground mb-1.5 leading-snug group-hover:ink-emerald transition-colors">
                        {step.title}
                      </h4>
                      <p className="text-[12px] text-muted-foreground leading-relaxed mb-3">
                        {step.description}
                      </p>

                      {/* Bullet Specs */}
                      <ul className="space-y-1 mb-4 flex-1">
                        {step.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-1.5 text-[11.5px] text-foreground/85 leading-snug"
                          >
                            <span
                              className="w-1 h-1 rounded-full shrink-0 mt-1.5"
                              style={{ backgroundColor: "var(--status-emerald-ink)" }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Progress Bar + Technology Pill */}
                      <div className="pt-3 border-t border-[var(--surface-border)] space-y-2">
                        <div className="w-full h-1.5 rounded-full bg-[var(--status-emerald-bg)] overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${stageProgress}%` }}
                            transition={{
                              duration: 0.75,
                              delay: 0.1 + idx * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="h-full rounded-full progress-beam"
                            style={{
                              backgroundColor: "var(--status-emerald-ink)",
                            }}
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[9.5px] font-mono uppercase tracking-wider text-muted-foreground">
                            Technology
                          </span>
                          <span className="inline-flex items-center w-fit text-[10.5px] font-mono font-semibold px-2.5 py-1 rounded-lg pill-emerald max-w-full whitespace-normal break-words leading-snug">
                            {step.tech}
                          </span>
                        </div>
                      </div>
                    </motion.div>

                    {/* Desktop Flow Arrow */}
                    {!isLast && (
                      <div className="hidden lg:flex items-center justify-center w-5 shrink-0">
                        <ChevronRight className="w-4 h-4 text-[var(--status-emerald-ink)]/65 animate-pulse" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Structured Execution Result Bar */}
            <div className="rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--status-emerald-bg)] p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <StatusPill tone="emerald">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{currentScenario.resultBadge}</span>
                  </StatusPill>
                  <span className="text-[11px] font-mono text-muted-foreground">
                    {currentScenario.resultLabel}
                  </span>
                </div>

                <a
                  href={currentScenario.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-obsidian inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shrink-0 w-full sm:w-auto"
                >
                  <span>Explore {currentScenario.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentScenario.resultBlocks.map((block) => (
                  <div
                    key={block.heading}
                    className="rounded-xl border border-[var(--status-emerald-border)] bg-[var(--surface-card)] p-3.5 space-y-1.5 min-w-0"
                  >
                    <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider ink-emerald">
                      {block.heading}
                    </div>
                    <div className="space-y-1">
                      {block.lines.map((line) => (
                        <p
                          key={line}
                          className="text-xs font-mono text-foreground leading-relaxed"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default InteractiveHeroPipeline;
