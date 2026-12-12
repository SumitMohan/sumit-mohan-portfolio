import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BrainCircuit, Server, Rocket, ArrowUpRight, Cpu } from "lucide-react";
import portraitPhoto from "@/assets/sumit-photo-new.jpg";
import { SectionHeader, StatusPill } from "@/components/ui/tactile-primitives";

const pillars = [
  {
    icon: BrainCircuit,
    title: "LLMs & Applied Logic",
    description:
      "Deep expertise in designing advanced Retrieval-Augmented Generation (RAG) pipelines and reasoning agents.",
  },
  {
    icon: Server,
    title: "Scalable MLOps",
    description:
      "Proficient in architecting low-latency microservices using FastAPI, vector databases, and cloud-native deployments.",
  },
  {
    icon: Rocket,
    title: "Zero-to-One Products",
    description:
      "Sole architect and creator of robust platforms like Astromology.com and the EdTech engine Code2Crack.",
  },
];

const AboutSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });

  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden bg-background transition-colors duration-300"
    >
      <div className="section-container relative z-10" ref={containerRef}>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Narrative & Core Pillars */}
          <motion.div
            className="lg:col-span-7 min-w-0"
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader
              indexLabel="02"
              eyebrow="About Me"
              icon={Cpu}
              align="left"
              className="mb-6 sm:mb-7"
              title={
                <>
                  Engineering Intelligent{" "}
                  <span className="ink-emerald">AI Solutions</span>
                </>
              }
            />

            {/* Credential Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <StatusPill tone="gold">PhD Candidate (ML)</StatusPill>
              <StatusPill tone="emerald">Published Researcher</StatusPill>
              <StatusPill tone="cobalt">GenAI Specialist</StatusPill>
            </div>

            <p className="text-foreground/90 text-base sm:text-[17px] leading-relaxed font-medium mb-7">
              With a strong foundation in deep learning and data science, I specialize in
              building scalable, production-ready AI architectures. My work bridges complex
              academic research with high-impact industrial applications.
            </p>

            {/* 3 Tactile Architecture Pillar Cards */}
            <div className="space-y-3">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="group tactile-card tactile-card-interactive rounded-2xl p-4 sm:p-5 flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl tactile-inset flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5 ink-emerald" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading font-bold text-foreground mb-1 text-sm tracking-wide uppercase">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 ink-emerald font-bold text-sm tracking-wide hover:gap-2.5 transition-all group"
              >
                <span>Explore My Production Platforms</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Portrait & Mission Card */}
          <motion.div
            className="lg:col-span-5 space-y-5 min-w-0"
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            {/* Framed Portrait */}
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <div className="tactile-card rounded-3xl p-2.5 sm:p-3 overflow-hidden">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-[var(--surface-recessed)]">
                  <img
                    src={portraitPhoto}
                    alt="Sumit Mohan - Principal GenAI & AI Systems Architect"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Floating Live Badge */}
              <div className="absolute -bottom-3 right-3 sm:right-5 tactile-card rounded-2xl px-3.5 py-2 shadow-md">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span
                      className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                      style={{ backgroundColor: "var(--status-emerald-ink)" }}
                    />
                    <span
                      className="relative inline-flex rounded-full h-2 w-2"
                      style={{ backgroundColor: "var(--status-emerald-ink)" }}
                    />
                  </span>
                  <span className="text-xs font-mono font-bold text-foreground">
                    Open to GenAI, AI Architect &amp; Tech Leadership
                  </span>
                </div>
              </div>
            </div>

            {/* Editorial Mission Quote Card */}
            <div className="tactile-card rounded-3xl p-5 sm:p-6 pt-7 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ backgroundColor: "var(--status-emerald-ink)" }}
              />
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Rocket className="w-4 h-4 ink-emerald" />
                  <h3 className="font-heading text-base font-bold text-foreground">
                    My Mission
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  Principles
                </span>
              </div>
              <blockquote className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed italic border-l-2 border-[var(--status-gold-border)] pl-4">
                &ldquo;To build production-grade AI systems that solve real-world problems -
                from intelligent platforms like Astromology.com to scalable EdTech solutions
                that democratize learning at scale.&rdquo;
              </blockquote>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
