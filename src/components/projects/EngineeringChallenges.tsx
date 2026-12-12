import { Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/tactile-primitives";
import type { CaseStudyData } from "@/data/projects/types";

interface EngineeringChallengesProps {
  project: CaseStudyData;
}

export const EngineeringChallenges = ({ project }: EngineeringChallengesProps) => {
  return (
    <section id="case-challenges" className="section-padding bg-background">
      <div className="section-container space-y-8">
        <SectionHeader
          indexLabel="06"
          eyebrow="Engineering Challenges"
          icon={Wrench}
          align="left"
          className="mb-4 sm:mb-6"
          title={
            <>
              Architectural Trade-Offs &amp;{" "}
              <span className="case-accent-text">Problem Solving</span>
            </>
          }
          subtitle="Real-world systems bottlenecks encountered while engineering and operating the platform independently, and the concrete approaches implemented to resolve them."
        />

        <div className="grid md:grid-cols-2 gap-5">
          {project.challenges.map((ch, idx) => (
            <motion.article
              key={ch.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: idx * 0.06 }}
              className={`tactile-card tactile-card-interactive luminous-sheen rounded-3xl overflow-hidden flex flex-col min-w-0 ${
                project.themeVariant === "code2crack" ? "card-topline-cyan" : "card-topline-gold"
              }`}
            >
              <div className="flex items-center justify-between gap-2 px-5 sm:px-6 py-3.5 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
                <span className="font-mono text-[11px] font-bold case-accent-text tabular-nums">
                  CHALLENGE 0{idx + 1}
                </span>
                <span className="font-mono text-[10.5px] text-muted-foreground uppercase">
                  Solved in Production
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                <h3 className="font-heading text-base sm:text-lg font-bold text-foreground leading-snug">
                  {ch.title}
                </h3>

                <div className="space-y-3 text-xs sm:text-[13px] leading-relaxed">
                  <div className="rounded-xl border border-[var(--case-accent-border,var(--status-emerald-border))] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] p-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">
                      Problem
                    </span>
                    <p className="text-foreground/90">{ch.problem}</p>
                  </div>

                  <div className="rounded-xl border border-[var(--case-accent-border,var(--status-emerald-border))] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] p-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider case-accent-text block mb-1">
                      Engineering Approach
                    </span>
                    <p className="text-foreground/90">{ch.approach}</p>
                  </div>

                  <div className="rounded-xl border border-[var(--case-accent-border,var(--status-emerald-border))] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] p-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">
                      Implementation
                    </span>
                    <p className="text-muted-foreground">{ch.implementation}</p>
                  </div>

                  <div className="rounded-xl border border-[var(--status-emerald-border)] bg-[var(--status-emerald-bg)] p-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider ink-emerald block mb-1">
                      Production Outcome
                    </span>
                    <p className="text-foreground font-medium">{ch.outcome}</p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
