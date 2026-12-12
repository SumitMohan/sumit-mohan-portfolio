import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuickConnectSheet } from "@/components/ui/QuickConnectSheet";
import { StatusPill } from "@/components/ui/tactile-primitives";
import type { CaseStudyData } from "@/data/projects/types";

interface ProjectCTAProps {
  project: CaseStudyData;
}

export const ProjectCTA = ({ project }: ProjectCTAProps) => {
  const [sheetOpen, setSheetOpen] = useState(false);
  const isCode2Crack = project.themeVariant === "code2crack";

  return (
    <section className="section-padding bg-background">
      <div className="section-container">
        <div
          className={`tactile-card rounded-3xl overflow-hidden shadow-[var(--shadow-sheet)] ${
            isCode2Crack ? "card-topline-cyan" : "card-topline-gold"
          }`}
        >
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-8 py-4 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                09 / Next Steps
              </span>
              <span className="text-muted-foreground/40">·</span>
              <span className="font-mono text-xs font-semibold case-accent-text">
                {project.domainDisplay}
              </span>
            </div>

            <StatusPill tone="emerald" pulse>
              Live Production
            </StatusPill>
          </div>

          {/* Two-Column Balanced Body */}
          <div className="p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: Statement & Primary Actions */}
            <div className="lg:col-span-7 space-y-5 min-w-0">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] font-mono font-semibold uppercase tracking-wider case-accent-pill">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span>End-to-End Engineering Ownership</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-[1.95rem] font-semibold text-foreground leading-[1.15] tracking-[-0.015em]">
                Explore {project.name} in Production
              </h2>

              <blockquote
                className="pl-4 border-l-2 text-sm sm:text-[15.5px] text-muted-foreground leading-relaxed"
                style={{ borderColor: "var(--case-accent-ink)" }}
              >
                &ldquo;I don&apos;t just build AI-powered applications. I independently
                architect, engineer, deploy and operate complete intelligent products in
                production.&rdquo;
              </blockquote>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Button
                  asChild
                  size="lg"
                  className="btn-obsidian rounded-full h-11 px-6 text-sm font-semibold w-full sm:w-auto"
                >
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                    <span>Visit Live Platform</span>
                  </a>
                </Button>

                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  onClick={() => setSheetOpen(true)}
                  className="premium-outline-btn rounded-full h-11 px-6 text-sm font-semibold w-full sm:w-auto"
                >
                  <Mail className="w-4 h-4 case-accent-text" />
                  <span>Contact Me</span>
                </Button>
              </div>
            </div>

            {/* Right: Navigation Cards */}
            <div className="lg:col-span-5 space-y-3 min-w-0">
              <Link
                to={project.siblingProject.route}
                className="group block rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-canvas)] p-4 sm:p-5 hover:border-[var(--case-accent-ink)]/50 transition-all duration-200 shadow-xs"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] case-accent-text">
                      Next Case Study
                    </div>
                    <div className="font-heading text-lg font-semibold text-foreground leading-tight">
                      {project.siblingProject.name}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {project.siblingProject.tagline}
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-4 h-4 text-foreground" />
                  </div>
                </div>
              </Link>

              <Link
                to="/#projects"
                className="group block rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-canvas)] p-4 sm:p-5 hover:border-[var(--surface-border-strong)] transition-all duration-200 shadow-xs"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Portfolio Overview
                    </div>
                    <div className="font-heading text-lg font-semibold text-foreground leading-tight">
                      Return to Projects
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      View all flagship platforms and shared infrastructure
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-center shrink-0 group-hover:-translate-x-0.5 transition-transform">
                    <ArrowLeft className="w-4 h-4 text-foreground" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <QuickConnectSheet open={sheetOpen} onOpenChange={setSheetOpen} />
    </section>
  );
};
