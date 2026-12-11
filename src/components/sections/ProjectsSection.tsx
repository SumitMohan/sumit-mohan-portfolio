import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Cloud, Cpu, Layers, ShieldCheck } from "lucide-react";
import { SectionHeader, StatusPill } from "@/components/ui/tactile-primitives";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { code2crackCaseStudy } from "@/data/projects/code2crack";
import { astromologyCaseStudy } from "@/data/projects/astromology";

const cloudInfrastructure = ["Oracle Cloud", "Supabase", "Cloudflare"];

const specializedSystems = [
  "Dedicated RAG Pipeline",
  "OpenAI Embeddings",
  "PostgreSQL pgvector",
  "Self-Hosted Judge0",
  "Swiss Ephemeris Computation",
];

const ProjectsSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden bg-background transition-colors duration-300"
    >
      <div className="section-container relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionHeader
            indexLabel="02"
            eyebrow="Production Flagship Platforms"
            icon={Layers}
            className="mb-8 sm:mb-10"
            title={
              <>
                Independently Built &amp;{" "}
                <span className="ink-emerald">Deployed Platforms</span>
              </>
            }
            subtitle="Two production-grade platforms independently conceptualized, architected, engineered and deployed - combining full-stack development, AI systems, specialized computation and cloud infrastructure."
          />

          {/* Independent End-to-End Ownership Banner */}
          <div className="max-w-5xl mx-auto mb-10 rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--status-emerald-bg)] px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-center lg:text-left shadow-xs">
            <div className="flex flex-col sm:flex-row items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-[var(--surface-card)] border border-[var(--status-emerald-border)] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 ink-emerald" />
              </div>
              <div className="min-w-0 space-y-0.5">
                <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] ink-emerald">
                  Independent End-to-End Engineering
                </div>
                <p className="text-xs sm:text-[13.5px] font-medium text-foreground leading-snug">
                  Sole ownership of product architecture, frontend, backend, databases, AI integration, infrastructure and production deployment.
                </p>
              </div>
            </div>
            <StatusPill tone="gold" className="mx-auto lg:mx-0 shrink-0">
              2 Independently Built Production Platforms
            </StatusPill>
          </div>
        </motion.div>

        {/* Two Side-by-Side Case Study Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex min-w-0"
          >
            <ProjectCard project={code2crackCaseStudy} indexNumber="01" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="flex min-w-0"
          >
            <ProjectCard project={astromologyCaseStudy} indexNumber="02" />
          </motion.div>
        </div>

        {/* Shared Production Infrastructure Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-8 tactile-card card-topline-emerald rounded-3xl overflow-hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-7 py-4 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
            <div className="space-y-0.5 min-w-0">
              <h3 className="font-heading text-lg sm:text-xl font-semibold text-foreground">
                Production Infrastructure &amp; Engineering
              </h3>
              <p className="text-xs sm:text-[13px] text-muted-foreground">
                Independently architected, deployed and maintained infrastructure powering two live production platforms.
              </p>
            </div>
            <StatusPill tone="emerald" pulse>
              Live Production Stack
            </StatusPill>
          </div>

          <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Cloud Infrastructure */}
            <div className="md:col-span-5 rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] p-4 space-y-3 min-w-0">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] ink-emerald">
                <Cloud className="w-3.5 h-3.5 shrink-0" />
                <span>Cloud Infrastructure</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cloudInfrastructure.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-xl border border-[var(--status-emerald-border)] bg-[var(--surface-card)] text-xs font-mono font-semibold text-foreground shadow-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Specialized Systems */}
            <div className="md:col-span-7 rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] p-4 space-y-3 min-w-0">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] ink-emerald">
                <Cpu className="w-3.5 h-3.5 shrink-0" />
                <span>Specialized Systems</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {specializedSystems.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-xl border border-[var(--status-emerald-border)] bg-[var(--surface-card)] text-xs font-mono font-semibold text-foreground shadow-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
