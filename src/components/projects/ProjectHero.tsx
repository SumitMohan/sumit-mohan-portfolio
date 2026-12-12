import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowDown,
  ExternalLink,
  ShieldCheck,
  UserCheck,
  ChevronRight,
  Cpu,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrowserFrame } from "@/components/projects/BrowserFrame";
import { AnimatedMetricValue, StatusPill } from "@/components/ui/tactile-primitives";
import type { CaseStudyData } from "@/data/projects/types";

interface ProjectHeroProps {
  project: CaseStudyData;
}

export const ProjectHero = ({ project }: ProjectHeroProps) => {
  const isCode2Crack = project.themeVariant === "code2crack";
  const words = project.hero.headline.split(" ");
  const splitAt = Math.max(1, words.length - 2);
  const leadHeadline = words.slice(0, splitAt).join(" ");
  const accentHeadline = words.slice(splitAt).join(" ");

  return (
    <section className="relative overflow-hidden bg-[var(--surface-canvas)] pt-24 sm:pt-28 pb-12 sm:pb-16 border-b border-[var(--surface-border)]">
      {/* Subtle Editorial Grid & Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[6%] w-[420px] sm:w-[540px] h-[420px] sm:h-[540px] rounded-full blur-3xl opacity-15"
        style={{
          background:
            "radial-gradient(circle, var(--case-accent-ink) 0%, transparent 72%)",
        }}
      />

      <div className="section-container relative z-10 space-y-7">
        {/* Breadcrumb & Quick Switch Bar */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono"
        >
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-muted-foreground hover:text-foreground hover:border-[var(--surface-border-strong)] transition-colors shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/50" />
            <Link
              to="/#projects"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Projects
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/50" />
            <span className="font-semibold case-accent-text">{project.name}</span>
          </div>

          <Link
            to={project.siblingProject.route}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] text-foreground font-semibold hover:border-[var(--surface-border-strong)] transition-colors shadow-xs"
          >
            <span>Switch to {project.siblingProject.name} Case Study</span>
            <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
          </Link>
        </nav>

        {/* Main Hero Split */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-6 space-y-4 min-w-0"
          >
            {/* Single-Row Status & Case Study Tag */}
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill tone="emerald" pulse>
                Live Production
              </StatusPill>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] font-mono font-semibold uppercase tracking-wider case-accent-pill">
                {isCode2Crack ? (
                  <Cpu className="w-3 h-3 shrink-0" />
                ) : (
                  <Compass className="w-3 h-3 shrink-0" />
                )}
                <span>{project.name} Case Study</span>
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {project.category}
              </div>

              <h1 className="font-heading text-2xl sm:text-[1.85rem] lg:text-[2.1rem] xl:text-[2.25rem] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground">
                {leadHeadline}{" "}
                <span className="case-accent-text">{accentHeadline}</span>
              </h1>

              <p className="text-sm sm:text-[15.5px] leading-[1.65] text-muted-foreground max-w-[50ch]">
                {project.hero.overview}
              </p>
            </div>

            {/* Compact Ownership & Role Card */}
            <div className="tactile-card rounded-2xl px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-xl case-accent-pill flex items-center justify-center shrink-0">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    {project.hero.ownershipBadge}
                  </div>
                  <div className="text-xs sm:text-[13px] font-semibold text-foreground truncate">
                    {project.hero.roleLabel}
                  </div>
                </div>
              </div>
              <ShieldCheck className="w-4 h-4 case-accent-text shrink-0 hidden sm:block" />
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-0.5">
              <Button
                asChild
                size="lg"
                className="btn-obsidian rounded-full h-10 px-6 text-sm font-semibold w-full sm:w-auto"
              >
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                  <span>Visit {project.domainDisplay}</span>
                </a>
              </Button>

              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() =>
                  document
                    .getElementById("case-architecture")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="premium-outline-btn rounded-full h-10 px-5 text-sm font-semibold w-full sm:w-auto"
              >
                <span>Inspect Architecture</span>
                <ArrowDown className="w-4 h-4 opacity-80" />
              </Button>
            </div>

            {/* Clean Single-Row Capability Pills */}
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {project.hero.highlights.slice(0, 4).map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] font-mono text-[10.5px] font-semibold text-foreground/85 shadow-xs"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--case-accent-ink)" }}
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Streamlined Production Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 min-w-0"
          >
            <div
              className={`tactile-card rounded-3xl p-4 sm:p-5 space-y-3.5 ${
                isCode2Crack ? "card-topline-cyan" : "card-topline-gold"
              }`}
            >
              <BrowserFrame
                src={project.hero.screenshot.src}
                alt={project.hero.screenshot.alt}
                urlLabel={project.domainDisplay}
                priority
              />

              {/* Balanced Engineering Metrics Strip */}
              <div className="rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-canvas)] grid grid-cols-3 divide-x divide-[var(--surface-border)] py-3 shadow-xs">
                {project.homepageCard.quickMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="px-2 sm:px-3 text-center min-w-0 flex flex-col justify-center"
                  >
                    <div className="font-sans text-sm sm:text-base font-bold text-foreground tabular-nums leading-tight">
                      <AnimatedMetricValue value={metric.value} />
                    </div>
                    <div className="font-mono text-[9px] sm:text-[9.5px] uppercase tracking-wider text-muted-foreground mt-1 leading-tight">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
