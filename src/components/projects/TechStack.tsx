import { Cpu } from "lucide-react";
import { SectionHeader } from "@/components/ui/tactile-primitives";
import type { CaseStudyData } from "@/data/projects/types";

interface TechStackProps {
  project: CaseStudyData;
}

export const TechStack = ({ project }: TechStackProps) => {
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
          {project.techStack.map((group) => (
            <div
              key={group.category}
              className="tactile-card rounded-2xl p-5 sm:p-6 flex flex-col gap-4 min-w-0"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--surface-border)]">
                <h3 className="font-heading text-base font-bold text-foreground">
                  {group.category}
                </h3>
                <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  {group.items.length} items
                </span>
              </div>

              <div className="space-y-3">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-[var(--surface-border)] bg-[var(--surface-canvas)] p-3.5 space-y-1"
                  >
                    <div className="text-xs sm:text-sm font-bold text-foreground">
                      {item.name}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.detail}
                    </p>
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
