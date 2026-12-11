import { BarChart3, CheckCircle2, Info } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedMetricValue, SectionHeader } from "@/components/ui/tactile-primitives";
import type { CaseStudyData } from "@/data/projects/types";

interface ProjectMetricsProps {
  project: CaseStudyData;
}

export const ProjectMetrics = ({ project }: ProjectMetricsProps) => {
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
              className="tactile-card tactile-card-interactive rounded-2xl p-5 flex flex-col justify-between gap-3 min-w-0"
            >
              <div className="space-y-1">
                <div className="font-sans text-2xl sm:text-3xl font-bold case-accent-text tabular-nums">
                  <AnimatedMetricValue value={metric.value} />
                </div>
                <h3 className="font-heading text-base sm:text-lg font-semibold text-foreground">
                  {metric.label}
                </h3>
              </div>
              <div className="space-y-2 pt-3 border-t border-[var(--surface-border)]">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {metric.context}
                </p>
                <span className="inline-block font-mono text-[10px] text-muted-foreground/80">
                  Source: {metric.source}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Production Achievements Checklist */}
        <div className="tactile-card rounded-3xl p-5 sm:p-7 space-y-4">
          <h3 className="font-heading text-base font-bold text-foreground">
            Verified Production Milestones
          </h3>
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

          <div className="pt-2 flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{project.results.verificationNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
