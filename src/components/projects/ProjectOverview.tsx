import { ShieldCheck, CheckCircle2, Compass, Lightbulb, Layers, Info } from "lucide-react";
import { SectionHeader } from "@/components/ui/tactile-primitives";
import type { CaseStudyData } from "@/data/projects/types";

interface ProjectOverviewProps {
  project: CaseStudyData;
}

export const ProjectOverview = ({ project }: ProjectOverviewProps) => {
  return (
    <section id="case-overview" className="section-padding bg-background">
      <div className="section-container space-y-10">
        <SectionHeader
          indexLabel="02"
          eyebrow="Project Overview & Ownership"
          icon={Compass}
          align="left"
          className="mb-4 sm:mb-6"
          title={
            <>
              Problem, Vision &amp;{" "}
              <span className="case-accent-text">Solo Engineering Execution</span>
            </>
          }
          subtitle={project.ownership.statement}
        />

        {/* Problem / Vision / Solution Triad */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          <div className="tactile-card rounded-2xl p-5 sm:p-6 space-y-2.5 min-w-0">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <span className="w-6 h-6 rounded-lg tactile-inset flex items-center justify-center case-accent-text">
                01
              </span>
              <span>Problem Statement</span>
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed">
              {project.overview.problemStatement}
            </p>
          </div>

          <div className="tactile-card rounded-2xl p-5 sm:p-6 space-y-2.5 min-w-0">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <span className="w-6 h-6 rounded-lg tactile-inset flex items-center justify-center case-accent-text">
                <Lightbulb className="w-3.5 h-3.5" />
              </span>
              <span>Product Vision</span>
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed">
              {project.overview.vision}
            </p>
          </div>

          <div className="tactile-card rounded-2xl p-5 sm:p-6 space-y-2.5 min-w-0">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <span className="w-6 h-6 rounded-lg tactile-inset flex items-center justify-center case-accent-text">
                <Layers className="w-3.5 h-3.5" />
              </span>
              <span>Engineered Solution</span>
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed">
              {project.overview.solution}
            </p>
          </div>
        </div>

        {/* Independent End-to-End Ownership Matrix */}
        <div className="tactile-card rounded-3xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl tactile-inset flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 case-accent-text" />
              </div>
              <div className="min-w-0">
                <div className="font-heading text-sm sm:text-base font-bold text-foreground">
                  {project.ownership.badge}
                </div>
                <div className="font-mono text-[11px] text-muted-foreground">
                  {project.ownership.role}
                </div>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full case-accent-pill font-mono text-[11px] font-bold uppercase tracking-wider shrink-0">
              {project.ownership.ownershipModel}
            </span>
          </div>

          <div className="p-5 sm:p-7">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-4">
              Solo End-to-End Engineering Responsibilities
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {project.ownership.responsibilities.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-[var(--case-accent-border,var(--status-emerald-border))] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] p-3.5 flex items-start gap-2.5 shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4 case-accent-text shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-[13px] font-medium text-foreground leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {project.overview.disclaimers && project.overview.disclaimers.length > 0 && (
          <div className="rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-recessed)] p-4 flex items-start gap-3">
            <Info className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs text-muted-foreground leading-relaxed">
              {project.overview.disclaimers.map((disclaimer) => (
                <p key={disclaimer}>{disclaimer}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
