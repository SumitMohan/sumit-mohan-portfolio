import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Brain, Cpu, BarChart3, Database, Server, Layers } from "lucide-react";
import { SectionHeader, SegmentedTabs, StatusPill } from "@/components/ui/tactile-primitives";

interface SkillCategory {
  icon: typeof Brain;
  title: string;
  tag: string;
  code: string;
  primarySkills: string[];
  secondarySkills: string[];
  badge: string;
  tone: "emerald" | "gold" | "cobalt" | "stone";
  focusLevel: number;
}

const expertise: SkillCategory[] = [
  {
    icon: Brain,
    title: "GenAI & LLMs",
    tag: "genai",
    code: "LLM-RAG-01",
    primarySkills: ["RAG Pipelines", "Transformers", "LoRA", "Vector Search"],
    secondarySkills: [
      "Prompt Engineering",
      "LangChain",
      "LlamaIndex",
      "Embeddings",
      "Semantic Retrieval",
      "Guardrails",
    ],
    badge: "Core Focus",
    tone: "emerald",
    focusLevel: 96,
  },
  {
    icon: BarChart3,
    title: "Machine Learning",
    tag: "ml",
    code: "ML-STAT-02",
    primarySkills: ["Scikit-learn", "XGBoost", "Feature Engineering"],
    secondarySkills: [
      "Model Tuning",
      "Ensemble Methods",
      "Classification",
      "Regression",
      "Cross-Validation",
    ],
    badge: "Foundation",
    tone: "gold",
    focusLevel: 94,
  },
  {
    icon: Cpu,
    title: "Deep Learning & NLP",
    tag: "dl",
    code: "DL-NLP-03",
    primarySkills: ["PyTorch", "TensorFlow", "Attention Mechanisms"],
    secondarySkills: [
      "Natural Language Processing",
      "Neural Networks",
      "Transfer Learning",
      "Tokenization",
    ],
    badge: "Specialization",
    tone: "cobalt",
    focusLevel: 91,
  },
  {
    icon: BarChart3,
    title: "Data Science & Analytics",
    tag: "ds",
    code: "DS-EDA-04",
    primarySkills: ["Pandas", "Exploratory Data Analysis", "Statistical Modeling"],
    secondarySkills: ["NumPy", "Hypothesis Testing", "Matplotlib", "Seaborn"],
    badge: "Applied",
    tone: "emerald",
    focusLevel: 93,
  },
  {
    icon: Server,
    title: "Backend & Microservices",
    tag: "backend",
    code: "API-SVC-05",
    primarySkills: ["FastAPI", "Python AsyncIO", "Microservices Architecture"],
    secondarySkills: ["RESTful APIs", "API Security", "WebSockets", "Rate Limiting"],
    badge: "Production",
    tone: "gold",
    focusLevel: 92,
  },
  {
    icon: Database,
    title: "Databases & MLOps",
    tag: "mlops",
    code: "VEC-OPS-06",
    primarySkills: ["FAISS", "Pinecone", "PostgreSQL", "Docker"],
    secondarySkills: ["ChromaDB", "SQLite", "CI/CD Pipelines", "Cloud Deployment", "Git"],
    badge: "Infrastructure",
    tone: "stone",
    focusLevel: 90,
  },
];

const filterTabs = [
  { id: "all", label: "All Skills", count: 6 },
  { id: "genai", label: "GenAI & LLMs" },
  { id: "ml", label: "Machine Learning" },
  { id: "dl", label: "Deep Learning" },
  { id: "backend", label: "Backend & MLOps" },
];

export const ExpertiseSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredSkills = expertise.filter((item) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "backend") return item.tag === "backend" || item.tag === "mlops";
    return item.tag === activeFilter;
  });

  return (
    <section
      id="expertise"
      className="section-padding relative overflow-hidden bg-background transition-colors duration-300"
    >
      <div className="section-container relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <SectionHeader
            indexLabel="03"
            eyebrow="Technical Arsenal"
            icon={Layers}
            className="mb-6 sm:mb-7"
            title={
              <>
                Core Areas of <span className="ink-emerald">Specialization</span>
              </>
            }
            subtitle="Deep technical expertise across generative AI, machine learning architectures, and production-grade AI platforms."
          />

          <div className="flex justify-center">
            <SegmentedTabs
              items={filterTabs}
              activeId={activeFilter}
              onChange={setActiveFilter}
              layoutId="skills-filter-tab"
              tone="gold"
            />
          </div>
        </motion.div>

        {/* Sub-Header Pair */}
        <div className="max-w-5xl mx-auto flex items-center justify-between px-1 mb-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground">
            Core Domains
          </span>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {filteredSkills.length} {filteredSkills.length === 1 ? "domain" : "domains"}
          </span>
        </div>

        {/* Bento Grid */}
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 max-w-5xl mx-auto"
        >
          {filteredSkills.map((item, index) => {
            const IconComponent = item.icon;
            const totalCount = item.primarySkills.length + item.secondarySkills.length;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
                className="group tactile-card tactile-card-interactive rounded-2xl p-4 sm:p-6 flex flex-col justify-between gap-4 min-w-0 w-full"
              >
                <div className="min-w-0">
                  {/* Header Row */}
                  <div className="flex flex-wrap items-start justify-between gap-2.5 mb-3.5">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl tactile-inset flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <IconComponent className="w-5 h-5 ink-emerald" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-heading text-base sm:text-lg font-bold text-foreground leading-snug">
                          {item.title}
                        </h3>
                        <span className="font-mono text-[10.5px] text-muted-foreground block">
                          {item.code} · {totalCount} tools
                        </span>
                      </div>
                    </div>

                    <StatusPill tone={item.tone}>{item.badge}</StatusPill>
                  </div>

                  {/* Focus Progress Bar */}
                  <div className="w-full h-1.5 rounded-full bg-[var(--surface-recessed)] overflow-hidden mb-4">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${item.focusLevel}%`,
                        backgroundColor: "var(--status-emerald-ink)",
                      }}
                    />
                  </div>

                  {/* Primary Skills */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {item.primarySkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg pill-emerald text-xs font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Secondary Skills */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.secondarySkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-canvas)] text-muted-foreground hover:text-foreground hover:border-[var(--surface-border-strong)] text-xs font-medium transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
