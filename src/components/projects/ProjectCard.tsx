import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, ShieldCheck, Layers, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedMetricValue, StatusPill } from "@/components/ui/tactile-primitives";
import { BrowserFrame } from "@/components/projects/BrowserFrame";
import type { CaseStudyData } from "@/data/projects/types";

interface ProjectCardProps {
  project: CaseStudyData;
  indexNumber: string;
}

export const ProjectCard = ({ project, indexNumber }: ProjectCardProps) => {
  const isCode2Crack = project.id === "code2crack";

  return (
    <article
      className={`tactile-card tactile-card-interactive rounded-3xl overflow-hidden flex flex-col justify-between ${
        isCode2Crack
          ? "theme-code2crack card-topline-cyan"
          : "theme-astromology card-topline-gold"
      }`}
    >
      {/* Top Ownership & Domain Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-3.5 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-[11px] font-bold case-accent-text">
            {indexNumber}
          </span>
          <span className="text-muted-foreground/50">/</span>
          <span className="font-mono text-xs font-bold text-foreground truncate">
            {project.name}
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-muted-foreground truncate">
            ({project.domainDisplay})
          </span>
        </div>

        <StatusPill tone="emerald" pulse>
          Live Production
        </StatusPill>
      </div>

      {/* Main Content Body */}
      <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          {/* Ownership Declaration Strip */}
          <div className="inline-flex flex-wrap items-center gap-1.5 px-3 py-1.5 rounded-xl case-accent-pill text-[11px] font-mono font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>{project.homepageCard.ownershipStrip}</span>
          </div>

          {/* Product Screenshot Frame */}
          <BrowserFrame
            src={project.homepageCard.coverImage}
            alt={project.homepageCard.coverAlt}
            urlLabel={project.domainDisplay}
            enableLightbox={false}
          />

          {/* Headline & Narrative */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center gap-2 text-[10.5px] font-mono font-semibold uppercase tracking-[0.14em] case-accent-text">
              {isCode2Crack ? (
                <Cpu className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Layers className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{project.category}</span>
            </div>
            <h3 className="font-heading text-xl sm:text-[1.45rem] font-semibold text-foreground leading-[1.2]">
              {project.homepageCard.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-[1.6]">
              {project.homepageCard.description}
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="rounded-2xl border border-[var(--case-accent-border,var(--status-emerald-border))] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] grid grid-cols-3 divide-x divide-[var(--surface-border)] py-3 shadow-xs">
            {project.homepageCard.quickMetrics.map((metric) => (
              <div key={metric.label} className="px-2 text-center min-w-0 flex flex-col justify-center">
                <div className="font-sans text-xs sm:text-sm font-bold case-accent-text tabular-nums leading-tight">
                  <AnimatedMetricValue value={metric.value} />
                </div>
                <div className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-wider text-muted-foreground mt-1 leading-tight">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Highlight Badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.homepageCard.highlightBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[var(--surface-border)] bg-[var(--surface-canvas)] text-foreground/90 text-[11px] font-mono font-semibold"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: "var(--case-accent-ink)" }}
                />
                <span>{badge}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Recessed Action Footer Bar */}
      <div className="px-5 sm:px-6 py-4 border-t border-[var(--surface-border)] bg-[var(--surface-canvas)] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <Button
          asChild
          size="lg"
          className="bg-[#0e7a40] hover:bg-[#0b6333] text-white border border-[#0b6333]/80 shadow-sm rounded-2xl px-4 h-11 text-sm font-semibold w-full group transition-colors"
        >
          <Link to={project.route}>
            <span>Explore Case Study</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </Button>

        <Button
          asChild
          size="lg"
          variant="outline"
          className="premium-outline-btn rounded-2xl px-4 h-11 text-sm font-semibold w-full"
        >
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            <span>Visit Live Platform</span>
            <ExternalLink className="w-3.5 h-3.5 case-accent-text" />
          </a>
        </Button>
      </div>
    </article>
  );
};
