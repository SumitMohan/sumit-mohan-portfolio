import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, FileCheck, Brain, Rocket, GraduationCap, Award } from "lucide-react";
import { SectionHeader, StatusPill } from "@/components/ui/tactile-primitives";

const achievements = [
  {
    icon: Trophy,
    title: "UGC-NET & GATE",
    description: "99th percentile in GATE",
    highlight: "99%ile",
    tone: "gold" as const,
  },
  {
    icon: FileCheck,
    title: "SCI Publications",
    description: "High impact factor research",
    highlight: "IF: 7",
    tone: "emerald" as const,
  },
  {
    icon: Rocket,
    title: "Astromology.com",
    description: "GenAI-powered platform (Live)",
    highlight: "Live",
    tone: "emerald" as const,
  },
  {
    icon: Brain,
    title: "Code2Crack",
    description: "AI EdTech platform at scale",
    highlight: "10K+",
    tone: "gold" as const,
  },
];

const qualifications = [
  {
    degree: "Ph.D. in Machine Learning",
    institution: "AKTU, Lucknow",
    year: "2026*",
    active: true,
  },
  {
    degree: "M.Tech in Computer Science",
    institution: "Computer Science",
    year: "2018",
    active: false,
  },
  {
    degree: "B.Tech in Computer Science",
    institution: "Computer Science",
    year: "2016",
    active: false,
  },
  {
    degree: "Polytechnic Diploma",
    institution: "Computer Science",
    year: "2013",
    active: false,
  },
];

const AchievementsSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });

  return (
    <section
      id="achievements"
      className="section-padding relative overflow-hidden bg-background transition-colors duration-300"
    >
      <div className="section-container relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            indexLabel="08"
            eyebrow="Recognition & Credentials"
            icon={Award}
            title={
              <>
                Key Achievements &amp;{" "}
                <span className="ink-emerald">Qualifications</span>
              </>
            }
            subtitle="Academic milestones, competitive exam rankings, and academic degrees."
          />
        </motion.div>

        {/* Achievements Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10 sm:mb-12">
          {achievements.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group tactile-card tactile-card-interactive rounded-2xl p-5 flex flex-col justify-between gap-4 min-w-0"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="w-11 h-11 rounded-xl tactile-inset flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <IconComponent className="w-5 h-5 ink-emerald" />
                  </div>
                  <StatusPill tone={item.tone}>{item.highlight}</StatusPill>
                </div>

                <div>
                  <h3 className="font-heading text-base font-bold text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Education Timeline Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-5xl mx-auto tactile-card rounded-3xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]/70">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 ink-emerald shrink-0" />
              <h3 className="font-heading text-base sm:text-lg font-bold text-foreground">
                Education Timeline
              </h3>
            </div>
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              4 milestones
            </span>
          </div>

          <div className="p-5 sm:p-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {qualifications.map((q) => (
                <div
                  key={q.degree}
                  className="rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-canvas)] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <StatusPill tone={q.active ? "gold" : "stone"}>
                      {q.year}
                    </StatusPill>
                    {q.active && (
                      <span className="font-mono text-[10px] font-semibold ink-emerald uppercase">
                        Pursuing
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm text-foreground leading-snug mb-1">
                      {q.degree}
                    </h4>
                    <p className="text-xs font-mono text-muted-foreground">
                      {q.institution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AchievementsSection;
