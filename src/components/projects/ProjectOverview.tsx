import { ShieldCheck, CheckCircle2, Compass, Lightbulb, Layers, Info, AlertTriangle } from "lucide-react";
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
          {[
            {
              step: "01",
              title: "Problem Statement",
              icon: AlertTriangle,
              body: project.overview.problemStatement,
              accent: false,
            },
            {
              step: "02",
              title: "Product Vision",
              icon: Lightbulb,
              body: project.overview.vision,
              accent: false,
            },
            {
              step: "03",
              title: "Engineered Solution",
              icon: Layers,
              body: project.overview.solution,
              accent: true,
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            const toplineClass = pillar.accent
              ? project.themeVariant === "code2crack"
                ? "card-topline-cyan"
                : "card-topline-gold"
              : "";
            return (
              <div
                key={pillar.step}
                className={`tactile-card tactile-card-interactive luminous-sheen rounded-2xl overflow-hidden flex flex-col min-w-0 ${toplineClass}`}
              >
                <div className="flex items-center justify-between gap-2 px-5 py-3.5 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="px-2 py-0.5 rounded-md case-accent-pill font-mono text-[10.5px] font-bold tabular-nums shrink-0">
                      {pillar.step}
                    </span>
                    <h3 className="font-heading text-base font-bold text-foreground truncate">
                      {pillar.title}
                    </h3>
                  </div>
                  <span className="w-7 h-7 rounded-lg tactile-inset flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5 case-accent-text" />
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex-1">
                  <p className="text-sm text-foreground/85 leading-[1.68]">
                    {pillar.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Independent End-to-End Ownership Matrix */}
        <div
          className={`tactile-card rounded-3xl overflow-hidden ${
            project.themeVariant === "code2crack" ? "card-topline-cyan" : "card-topline-gold"
          }`}
        >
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
