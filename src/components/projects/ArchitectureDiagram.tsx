import { useState } from "react";
import { Network, ArrowRight, Info } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeader, SegmentedTabs, StatusPill } from "@/components/ui/tactile-primitives";
import type { CaseStudyData } from "@/data/projects/types";

interface ArchitectureDiagramProps {
  project: CaseStudyData;
}

export const ArchitectureDiagram = ({ project }: ArchitectureDiagramProps) => {
  const [activeWorkflowId, setActiveWorkflowId] = useState(
    project.architecture.workflows[0]?.id || ""
  );

  const activeWorkflow =
    project.architecture.workflows.find((w) => w.id === activeWorkflowId) ||
    project.architecture.workflows[0];

  return (
    <section id="case-architecture" className="section-padding bg-background">
      <div className="section-container space-y-10">
        <SectionHeader
          indexLabel="04"
          eyebrow="System Architecture"
          icon={Network}
          align="left"
          className="mb-4 sm:mb-6"
          title={
            <>
              Layered Architecture &amp;{" "}
              <span className="case-accent-text">Data Flow Pipelines</span>
            </>
          }
          subtitle={project.architecture.conceptualNote}
        />

        {/* Conceptual 6-Layer Stack Diagram */}
        <div
          className={`tactile-card rounded-3xl overflow-hidden ${
            project.themeVariant === "code2crack" ? "card-topline-cyan" : "card-topline-gold"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-7 py-4 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-foreground">
              {project.name} - 6-Layer Conceptual Architecture
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              Top-down system topology
            </span>
          </div>

          <div className="p-4 sm:p-7 space-y-3">
            {project.architecture.layers.map((layer, idx) => (
              <motion.div
                key={layer.layerNumber}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="luminous-sheen rounded-2xl border border-[var(--case-accent-border,var(--status-emerald-border))] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] hover:border-[var(--case-accent-ink,var(--status-emerald-ink))]/60 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors shadow-xs"
              >
                <div className="lg:w-[34%] min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md case-accent-pill font-mono text-[11px] font-bold">
                      {layer.layerNumber}
                    </span>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-foreground">
                      {layer.name}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {layer.role}
                  </p>
                </div>

                <div className="lg:w-[66%] flex flex-wrap gap-1.5">
                  {layer.modules.map((mod) => (
                    <span
                      key={mod}
                      className="px-2.5 py-1 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-xs font-mono text-foreground"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}

            <div className="pt-2 flex items-start gap-2 text-xs text-muted-foreground">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>
                Conceptual layer representation grouping related client routes, Edge Functions, computational engines, and external services; actual runtime execution uses direct HTTPS calls and Supabase Edge proxies.
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Production Data-Flow Diagrams */}
        {activeWorkflow && (
          <div className="tactile-card rounded-3xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
              <SegmentedTabs
                items={project.architecture.workflows.map((w) => ({
                  id: w.id,
                  label: w.title,
                }))}
                activeId={activeWorkflow.id}
                onChange={setActiveWorkflowId}
                layoutId={`${project.id}-arch-workflow-tab`}
                tone="gold"
              />
              <StatusPill tone="emerald">{activeWorkflow.badge}</StatusPill>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeWorkflow.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="p-5 sm:p-7 space-y-5"
              >
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {activeWorkflow.description}
                </p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {activeWorkflow.steps.map((step, idx) => (
                    <motion.div
                      key={step.step}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.26, delay: idx * 0.04 }}
                      className="luminous-sheen rounded-2xl border border-[var(--case-accent-border,var(--status-emerald-border))] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] hover:border-[var(--case-accent-ink,var(--status-emerald-ink))]/60 p-4 flex flex-col justify-between gap-3 transition-all hover:-translate-y-0.5 shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded-md case-accent-pill font-mono text-[11px] font-bold tabular-nums">
                          {step.step}
                        </span>
                        {idx < activeWorkflow.steps.length - 1 && (
                          <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/60 animate-pulse" />
                        )}
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="font-heading text-sm font-bold text-foreground">
                          {step.component}
                        </h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {step.detail}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};
