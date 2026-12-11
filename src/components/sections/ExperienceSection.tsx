import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, Rocket, Award } from "lucide-react";
import { SectionHeader, StatusPill } from "@/components/ui/tactile-primitives";

interface ExperienceItem {
  role: string;
  institution: string;
  period: string;
  description: string;
  current: boolean;
  tag: string;
  tone: "emerald" | "gold" | "cobalt" | "stone";
  initial: string;
}

const experiences: ExperienceItem[] = [
  {
    role: "Founder / Platform Architect",
    institution: "Code2Crack & Astromology",
    period: "Ongoing",
    description:
      "Built a scalable multi-tenant EdTech SaaS platform with AI-driven learning and analytics. Designed and deployed LLM-based tutoring system using retrieval techniques. Built and deployed a production-grade GenAI application (Astromology) using RAG architecture and LLMs.",
    current: true,
    tag: "Founding",
    tone: "gold",
    initial: "FA",
  },
  {
    role: "Head - Technical Training",
    institution: "CodeQuotient Pvt. Ltd.",
    period: "Jan 2025 - Present",
    description:
      "Designed and delivered data science and machine learning pipelines including EDA, feature engineering, and model development. Mentored students on real-world AI/ML and GenAI projects, including LLM and RAG-based systems.",
    current: true,
    tag: "Leadership",
    tone: "emerald",
    initial: "CQ",
  },
  {
    role: "Senior Technical Trainer",
    institution: "Sharda University, Greater Noida",
    period: "Apr 2023 - Jan 2025",
    description:
      "Delivered training in Python, Data Science, and Machine Learning with hands-on project implementation. Built end-to-end ML workflows covering data preprocessing, modeling, and evaluation.",
    current: false,
    tag: "Technical",
    tone: "cobalt",
    initial: "SU",
  },
  {
    role: "Head of Department - CSE",
    institution: "SDGI Global University, Ghaziabad",
    period: "Mar 2022 - Apr 2023",
    description:
      "Led curriculum modernization by integrating AI/ML and data science concepts. Strengthened industry collaboration for internships and technical training. Managed academic operations and faculty coordination.",
    current: false,
    tag: "Leadership",
    tone: "stone",
    initial: "SG",
  },
  {
    role: "Training & Placement",
    institution: "BIET Jhansi - Autonomous Institute",
    period: "Mar 2019 - Feb 2022",
    description:
      "Delivered technical training aligned with industry hiring standards. Mentored students and coordinated internships and placement preparation.",
    current: false,
    tag: "Technical",
    tone: "stone",
    initial: "BJ",
  },
];

const ExperienceSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });

  return (
    <section
      id="experience"
      className="section-padding relative overflow-hidden bg-background transition-colors duration-300"
    >
      <div className="section-container relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            indexLabel="05"
            eyebrow="Career Journey"
            icon={Award}
            title={
              <>
                Professional <span className="ink-emerald">Experience</span>
              </>
            }
            subtitle="A progressive journey through AI engineering, platform building, and technical leadership."
          />
        </motion.div>

        {/* Tactile Career Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Vertical Hairline Rail */}
            <motion.div
              className="absolute left-5 sm:left-6 top-2 bottom-2 w-px bg-[var(--surface-border-strong)]"
              style={{ transformOrigin: "top" }}
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1, ease: "easeOut" }}
            />

            <div className="space-y-5 sm:space-y-6">
              {experiences.map((exp, index) => (
                <motion.div
                  key={`${exp.role}-${exp.institution}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.1 + index * 0.08 }}
                  className="relative flex items-start gap-3.5 sm:gap-6"
                >
                  {/* Node Monogram */}
                  <div
                    className={`relative z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center text-xs font-mono font-bold shrink-0 border-2 border-background shadow-xs ${
                      exp.current
                        ? "pill-emerald"
                        : "tactile-card text-foreground"
                    }`}
                  >
                    {exp.initial}
                  </div>

                  {/* Card */}
                  <div className="flex-1 min-w-0 tactile-card tactile-card-interactive rounded-2xl p-4 sm:p-6">
                    {/* Badges + Period Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {exp.current && (
                          <StatusPill tone="emerald" pulse>
                            Current
                          </StatusPill>
                        )}
                        <StatusPill tone={exp.tone}>{exp.tag}</StatusPill>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-muted-foreground tabular-nums">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="font-heading text-base sm:text-lg font-bold text-foreground mb-1.5">
                      {exp.role}
                    </h3>

                    <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold ink-emerald mb-3.5">
                      {index === 0 ? (
                        <Rocket className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <Briefcase className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{exp.institution}</span>
                    </div>

                    <div className="w-full h-px bg-[var(--surface-border)] mb-3.5" />

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
