import {
  ArrowDown,
  BrainCircuit,
  Cloud,
  Cpu,
  FileText,
  Layers,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { StatusPill } from "@/components/ui/tactile-primitives";
import { HeroProfileCard } from "@/components/sections/HeroProfileCard";

const coreCapabilities = [
  { icon: Cpu, label: "End-to-End AI Engineering" },
  { icon: BrainCircuit, label: "LLMs & RAG" },
  { icon: Layers, label: "Full-Stack Architecture" },
  { icon: Cloud, label: "Oracle Cloud" },
];

const HeroSection = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 overflow-hidden bg-background transition-colors duration-300"
    >
      {/* Subtle Architectural Paper Grid & Soft Ambient Orbs */}
      <div className="absolute inset-0 paper-grid opacity-60 pointer-events-none [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000_40%,transparent_100%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[6%] w-[360px] sm:w-[520px] h-[360px] sm:h-[520px] rounded-full blur-3xl opacity-35 dark:opacity-20 animate-aurora-drift"
        style={{
          background:
            "radial-gradient(circle, rgba(14, 122, 64, 0.2) 0%, rgba(222, 200, 127, 0.12) 55%, transparent 72%)",
        }}
      />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-[minmax(0,1.16fr)_minmax(0,0.94fr)] gap-8 xl:gap-10 items-center">
          {/* Left Column: Core Positioning, Narrative, CTAs & Technical Badges */}
          <div className="flex flex-col items-start text-left space-y-5 sm:space-y-6 min-w-0">
            {/* Availability Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <StatusPill tone="emerald" pulse>
                Open to GenAI Engineer, AI Architect &amp; Tech Leadership Roles
              </StatusPill>
            </motion.div>

            {/* Editorial Headline & Overview Description */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
              className="space-y-4"
            >
              <h1 className="font-heading text-[1.72rem] sm:text-[2.15rem] md:text-[2.38rem] lg:text-[2.3rem] xl:text-[2.56rem] font-semibold tracking-[-0.024em] leading-[1.1] text-foreground">
                <span className="block">Engineering Intelligent Systems.</span>
                <span className="block mt-1 ink-shimmer-emerald">
                  From Research to Production.
                </span>
              </h1>

              <p className="text-muted-foreground text-[15px] sm:text-base lg:text-[17px] max-w-2xl leading-relaxed font-normal">
                GenAI Engineer, Researcher &amp; Independent Product Builder with 8+ years of experience architecting and engineering intelligent systems. I independently build end-to-end AI products, combining LLMs, RAG, computational intelligence, full-stack engineering and cloud infrastructure to transform complex ideas into production-ready platforms.
              </p>
            </motion.div>

            {/* Tiered Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto pt-1"
            >
              <Button
                size="lg"
                className="btn-obsidian h-11 px-5 sm:px-6 rounded-2xl text-sm font-semibold w-full sm:w-auto"
                onClick={() => scrollToSection("projects")}
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4 opacity-85" />
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="premium-outline-btn luminous-sheen h-11 px-5 sm:px-6 rounded-2xl text-sm font-semibold w-full sm:w-auto"
              >
                <a
                  href="/Resume.pdf"
                  download="Sumit_Mohan_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  <span>Download Resume</span>
                </a>
              </Button>

              <Button
                size="lg"
                variant="ghost"
                className="h-11 px-4 rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-[var(--surface-hover)] hover:border-[var(--status-emerald-ink)]/60 shadow-xs w-full sm:w-auto transition-all"
                onClick={() => scrollToSection("contact")}
              >
                <Mail className="w-4 h-4 ink-emerald" />
                <span>Let&apos;s Connect</span>
              </Button>
            </motion.div>

            {/* Representative Engineering Capability Badges */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
              className="pt-1 w-full"
            >
              <div className="flex flex-wrap items-center gap-2">
                {coreCapabilities.map((item, i) => {
                  const IconComponent = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.24 + i * 0.04 }}
                      whileHover={{ y: -2 }}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl tactile-card tactile-card-interactive text-xs font-semibold text-foreground cursor-default"
                    >
                      <span className="w-5 h-5 rounded-md tactile-inset ring-1 ring-[var(--status-emerald-border)] flex items-center justify-center shrink-0">
                        <IconComponent className="w-3 h-3 ink-emerald" />
                      </span>
                      <span>{item.label}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Engineering Profile & Product Ownership Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
            className="min-w-0"
          >
            <HeroProfileCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
