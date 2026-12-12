import { CheckCircle2, Cpu } from "lucide-react";
import { SectionHeader } from "@/components/ui/tactile-primitives";
import type { CaseStudyData } from "@/data/projects/types";

interface TechStackProps {
  project: CaseStudyData;
}

export const TechStack = ({ project }: TechStackProps) => {
  const isCode2Crack = project.themeVariant === "code2crack";

  return (
    <section id="case-tech" className="section-padding bg-background">
      <div className="section-container space-y-8">
        <SectionHeader
          indexLabel="05"
          eyebrow="Engineering & Technology"
          icon={Cpu}
          align="left"
          className="mb-4 sm:mb-6"
          title={
            <>
              Verified <span className="case-accent-text">Technology Stack</span>
            </>
          }
          subtitle={`Grouped engineering technologies directly verified in the ${project.name} repository and production infrastructure.`}
        />

        <div
          className={`grid gap-5 ${
            project.techStack.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"
          }`}
        >
          {project.techStack.map((group, groupIdx) => (
            <div
              key={group.category}
              className={`tactile-card tactile-card-interactive luminous-sheen rounded-3xl overflow-hidden flex flex-col min-w-0 ${
                isCode2Crack ? "card-topline-cyan" : "card-topline-gold"
              }`}
            >
              {/* Structured Header Bar */}
              <div className="flex items-center justify-between gap-2 px-5 sm:px-6 py-3.5 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2 py-0.5 rounded-md case-accent-pill font-mono text-[10.5px] font-bold tabular-nums shrink-0">
                    {String(groupIdx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-base font-bold text-foreground truncate">
                    {group.category}
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] font-mono text-[10.5px] text-muted-foreground tabular-nums shrink-0">
                  {group.items.length} modules
                </span>
              </div>

              {/* Tech Items */}
              <div className="p-5 sm:p-6 space-y-3 flex-1">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-[var(--surface-border)] bg-[var(--surface-canvas)] p-3.5 flex items-start gap-2.5 transition-colors hover:border-[var(--case-accent-border)]"
                  >
                    <CheckCircle2 className="w-4 h-4 case-accent-text shrink-0 mt-0.5" />
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-xs sm:text-sm font-bold text-foreground">
                        {item.name}
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
