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
import type { CaseStudyData } from "@/data/projects/types";

interface ProjectHeroProps {
  project: CaseStudyData;
}

export const ProjectHero = ({ project }: ProjectHeroProps) => {
  const isCode2Crack = project.themeVariant === "code2crack";

  return (
    <section
      className="relative overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-16"
      style={{
        backgroundColor: "var(--case-hero-bg)",
        color: "var(--case-hero-ink)",
      }}
    >
      {/* Ambient Cosmic / Cyber Luminous Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[8%] w-[420px] sm:w-[560px] h-[420px] sm:h-[560px] rounded-full blur-3xl opacity-25 animate-aurora-drift"
        style={{
          background:
            "radial-gradient(circle, var(--case-hero-accent) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 w-[320px] h-[320px] rounded-full blur-3xl opacity-15"
        style={{
          background:
            "radial-gradient(circle, var(--case-hero-accent) 0%, transparent 72%)",
        }}
      />

      <div className="section-container relative z-10 space-y-8">
        {/* Breadcrumb & Quick Switch Bar */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono"
        >
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-colors hover:opacity-90"
              style={{
                borderColor: "var(--case-hero-border)",
                backgroundColor: "var(--case-hero-surface)",
                color: "var(--case-hero-muted)",
              }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            <Link
              to="/#projects"
              className="hover:underline"
              style={{ color: "var(--case-hero-muted)" }}
            >
              Projects
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            <span className="font-semibold" style={{ color: "var(--case-hero-accent)" }}>
              {project.name}
            </span>
          </div>

          <Link
            to={project.siblingProject.route}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-semibold transition-colors hover:opacity-90"
            style={{
              borderColor: "var(--case-hero-border)",
              backgroundColor: "var(--case-hero-surface)",
              color: "var(--case-hero-ink)",
            }}
          >
            <span>Switch to {project.siblingProject.name} Case Study</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </nav>

        {/* Main Hero Split */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-6 space-y-5 min-w-0"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider border"
                style={{
                  backgroundColor: "rgba(16, 185, 129, 0.14)",
                  borderColor: "rgba(52, 211, 153, 0.35)",
                  color: "#6EE7B7",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {project.hero.statusBadge}
              </span>

              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider border"
                style={{
                  backgroundColor: "var(--case-hero-pill-bg)",
                  borderColor: "var(--case-hero-pill-border)",
                  color: "var(--case-hero-accent)",
                }}
              >
                <ShieldCheck className="w-3 h-3" />
                {project.hero.ownershipBadge}
              </span>
            </div>

            <div className="space-y-3">
              <div
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em]"
                style={{ color: "var(--case-hero-accent)" }}
              >
                {isCode2Crack ? (
                  <Cpu className="w-4 h-4 shrink-0" />
                ) : (
                  <Compass className="w-4 h-4 shrink-0" />
                )}
                <span>
                  {project.name} - {project.category}
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[3.1rem] font-semibold leading-[1.08] tracking-[-0.022em]">
                {project.hero.headline}
              </h1>

              <p
                className="text-sm sm:text-base lg:text-[17px] leading-relaxed"
                style={{ color: "var(--case-hero-muted)" }}
              >
                {project.hero.overview}
              </p>
            </div>

            {/* Role Callout */}
            <div
              className="rounded-2xl border p-3.5 flex items-center gap-3"
              style={{
                borderColor: "var(--case-hero-border)",
                backgroundColor: "var(--case-hero-surface)",
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: "var(--case-hero-pill-bg)",
                  border: "1px solid var(--case-hero-pill-border)",
                  color: "var(--case-hero-accent)",
                }}
              >
                <UserCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div
                  className="text-[10px] font-mono uppercase tracking-wider"
                  style={{ color: "var(--case-hero-muted)" }}
                >
                  Engineering Ownership &amp; Role
                </div>
                <div className="text-xs sm:text-sm font-semibold truncate">
                  {project.hero.roleLabel}
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Button
                asChild
                size="lg"
                className="rounded-2xl h-11 px-6 text-sm font-bold w-full sm:w-auto"
                style={{
                  backgroundColor: "var(--case-hero-accent)",
                  color: "#090d16",
                }}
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
                className="rounded-2xl h-11 px-6 text-sm font-semibold w-full sm:w-auto"
                style={{
                  backgroundColor: "var(--case-hero-surface)",
                  borderColor: "var(--case-hero-border)",
                  color: "var(--case-hero-ink)",
                }}
              >
                <span>Inspect System Architecture</span>
                <ArrowDown className="w-4 h-4 opacity-80" />
              </Button>
            </div>

            {/* Quick Tech Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.hero.highlights.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-lg border font-mono text-[11px] font-semibold transition-transform hover:-translate-y-0.5"
                  style={{
                    borderColor: "var(--case-hero-border)",
                    backgroundColor: "var(--case-hero-surface)",
                    color: "var(--case-hero-muted)",
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Real Product Screenshot inside Browser Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 min-w-0 relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl opacity-25 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle at 60% 40%, var(--case-hero-accent), transparent 72%)",
              }}
            />
            <BrowserFrame
              src={project.hero.screenshot.src}
              alt={project.hero.screenshot.alt}
              urlLabel={project.domainDisplay}
              caption={project.hero.screenshot.caption}
              priority
              className="relative z-10"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
