import { BarChart3, CheckCircle2, FileCode2, Info, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedMetricValue, SectionHeader, StatusPill } from "@/components/ui/tactile-primitives";
import type { CaseStudyData } from "@/data/projects/types";

interface ProjectMetricsProps {
  project: CaseStudyData;
}

export const ProjectMetrics = ({ project }: ProjectMetricsProps) => {
  const isCode2Crack = project.themeVariant === "code2crack";

  return (
    <section id="case-results" className="section-padding bg-background">
      <div className="section-container space-y-8">
        <SectionHeader
          indexLabel="08"
          eyebrow="Results & Impact"
          icon={BarChart3}
          align="left"
          className="mb-4 sm:mb-6"
          title={
            <>
              Verified Scope &amp;{" "}
              <span className="case-accent-text">Production Impact</span>
            </>
          }
          subtitle="Metrics and capabilities verified directly against the production codebase and live public surfaces."
        />

        {/* Verified Metrics Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.results.verifiedMetrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="tactile-card tactile-card-interactive luminous-sheen rounded-2xl p-5 flex flex-col justify-between gap-4 min-w-0"
            >
              <div className="space-y-3">
                {/* Index & Verified Indicator */}
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-md case-accent-pill font-mono text-[10.5px] font-bold tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    <ShieldCheck className="w-3.5 h-3.5 ink-emerald" />
                    <span>Verified</span>
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="font-sans text-2xl sm:text-[1.9rem] font-bold case-accent-text tabular-nums leading-tight">
                    <AnimatedMetricValue value={metric.value} />
                  </div>
                  <h3 className="font-heading text-base sm:text-lg font-semibold text-foreground leading-snug">
                    {metric.label}
                  </h3>
                </div>

                <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
                  {metric.context}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--surface-border)] bg-[var(--surface-canvas)] px-3 py-2 flex items-center gap-2 min-w-0">
                <FileCode2 className="w-3.5 h-3.5 case-accent-text shrink-0" />
                <span className="font-mono text-[10px] text-muted-foreground truncate">
                  {metric.source}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Production Achievements Checklist */}
        <div
          className={`tactile-card rounded-3xl overflow-hidden ${
            isCode2Crack ? "card-topline-cyan" : "card-topline-gold"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-7 py-4 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
            <h3 className="font-heading text-base sm:text-lg font-bold text-foreground">
              Verified Production Milestones
            </h3>
            <StatusPill tone="emerald" pulse>
              Production Active
            </StatusPill>
          </div>

          <div className="p-5 sm:p-7 space-y-5">
            <div className="grid sm:grid-cols-2 gap-3">
              {project.results.productionCapabilities.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-[var(--surface-border)] bg-[var(--surface-canvas)] p-3.5 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 ink-emerald shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-foreground leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[var(--surface-border)] bg-[var(--surface-recessed)] px-4 py-3 flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed">
              <Info className="w-4 h-4 case-accent-text shrink-0 mt-0.5" />
              <span>{project.results.verificationNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
