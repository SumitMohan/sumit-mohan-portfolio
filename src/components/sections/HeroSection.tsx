import {
  ArrowDown,
  BrainCircuit,
  Cloud,
  Cpu,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { StatusPill } from "@/components/ui/tactile-primitives";
import { HeroProfileCard } from "@/components/sections/HeroProfileCard";

const coreCapabilities = [
  { icon: BrainCircuit, label: "LLMs & RAG" },
  { icon: Cpu, label: "AI Engineering" },
  { icon: Cloud, label: "Cloud Architecture" },
];

const HeroSection = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative pt-24 pb-10 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16 overflow-hidden bg-background transition-colors duration-300"
    >
      {/* Subtle Architectural Paper Grid & Soft Ambient Glow */}
      <div className="absolute inset-0 paper-grid opacity-55 pointer-events-none [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000_40%,transparent_100%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[6%] w-[320px] sm:w-[480px] h-[320px] sm:h-[480px] rounded-full blur-3xl opacity-30 dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(14, 122, 64, 0.18) 0%, rgba(222, 200, 127, 0.1) 55%, transparent 72%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] gap-7 sm:gap-9 lg:gap-10 items-center">
          {/* Left Column: Core Positioning, Headline, Short Description, 2 CTAs & 3 Badges */}
          <div className="flex flex-col items-start text-left space-y-5 sm:space-y-6 min-w-0">
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="max-w-full"
            >
              <StatusPill
                tone="emerald"
                pulse
                className="max-w-full whitespace-normal text-left leading-snug text-[10px] sm:text-[11px]"
              >
                OPEN TO GENAI &amp; TECHNOLOGY LEADERSHIP ROLES
              </StatusPill>
            </motion.div>

            {/* Editorial Headline & Concise Description */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
              className="space-y-3.5 sm:space-y-4 w-full"
            >
              <h1 className="font-heading text-[clamp(2.125rem,4.1vw,2.75rem)] font-semibold tracking-[-0.024em] leading-[1.1] text-foreground">
                <span className="block">Engineering Intelligent Systems.</span>
                <span className="block mt-1 ink-shimmer-emerald">
                  From Research to Production.
                </span>
              </h1>

              <p className="text-muted-foreground text-[clamp(0.9375rem,1.35vw,1.0625rem)] max-w-[46ch] leading-[1.6] font-normal">
                Building production-ready AI products through GenAI, full-stack engineering and cloud architecture.
              </p>
            </motion.div>

            {/* Two Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto pt-0.5"
            >
              <Button
                size="lg"
                className="btn-obsidian h-12 sm:h-11 px-6 rounded-2xl text-sm font-semibold w-full sm:w-auto"
                onClick={() => scrollToSection("projects")}
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4 opacity-85" />
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="premium-outline-btn luminous-sheen h-12 sm:h-11 px-6 rounded-2xl text-sm font-semibold w-full sm:w-auto"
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
            </motion.div>

            {/* Three Compact Technology Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
              className="pt-0.5 w-full"
            >
              <div className="flex flex-wrap items-center gap-2">
                {coreCapabilities.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl tactile-card text-[11px] sm:text-xs font-semibold text-foreground"
                    >
                      <span className="w-5 h-5 rounded-md tactile-inset ring-1 ring-[var(--status-emerald-border)] flex items-center justify-center shrink-0">
                        <IconComponent className="w-3 h-3 ink-emerald" />
                      </span>
                      <span className="whitespace-nowrap">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Engineering Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
            className="min-w-0 w-full"
          >
            <HeroProfileCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
