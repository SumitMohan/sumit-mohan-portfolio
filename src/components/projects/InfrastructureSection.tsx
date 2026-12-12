import { Cloud, Globe, Database, Cpu, Brain, Server } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader, StatusPill } from "@/components/ui/tactile-primitives";
import type { CaseStudyData, InfrastructureNode } from "@/data/projects/types";

interface InfrastructureSectionProps {
  project: CaseStudyData;
}

const iconMap: Record<InfrastructureNode["iconKey"], typeof Cloud> = {
  cloud: Cloud,
  cdn: Globe,
  db: Database,
  compute: Cpu,
  ai: Brain,
  vector: Server,
};

export const InfrastructureSection = ({ project }: InfrastructureSectionProps) => {
  return (
    <section id="case-infrastructure" className="section-padding bg-background">
      <div className="section-container space-y-8">
        <SectionHeader
          indexLabel="07"
          eyebrow="Infrastructure & Deployment"
          icon={Cloud}
          align="left"
          className="mb-4 sm:mb-6"
          title={
            <>
              Production Cloud &amp;{" "}
              <span className="case-accent-text">Service Topology</span>
            </>
          }
          subtitle={project.infrastructure.summary}
        />

        <div
          className={`tactile-card rounded-3xl overflow-hidden ${
            project.themeVariant === "code2crack" ? "card-topline-cyan" : "card-topline-gold"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-7 py-4 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
            <span className="font-mono text-xs font-bold text-foreground">
              {project.infrastructure.deploymentModel}
            </span>
            <StatusPill tone="emerald" pulse>
              Active Production Deployment
            </StatusPill>
          </div>

          <div className="p-5 sm:p-7 grid sm:grid-cols-2 gap-4">
            {project.infrastructure.layers.map((node, idx) => {
              const Icon = iconMap[node.iconKey];
              return (
                <motion.div
                  key={node.layer}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.36, delay: idx * 0.05 }}
                  className="luminous-sheen rounded-2xl border border-[var(--case-accent-border,var(--status-emerald-border))] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] hover:border-[var(--case-accent-ink,var(--status-emerald-ink))]/60 p-4 sm:p-5 flex items-start gap-4 min-w-0 transition-all hover:-translate-y-0.5 shadow-xs"
                >
                  <div className="w-11 h-11 rounded-xl tactile-inset flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 case-accent-text" />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        {node.layer}
                      </span>
                      <span className="px-2 py-0.5 rounded-md case-accent-pill font-mono text-[10.5px] font-bold">
                        {node.provider}
                      </span>
                    </div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-foreground">
                      {node.scope}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
                      {node.responsibility}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
