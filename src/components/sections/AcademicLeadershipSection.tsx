import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Award,
  BookOpen,
  ChartNoAxesColumnIncreasing,
  ClipboardCheck,
  GraduationCap,
  Handshake,
  Users,
} from "lucide-react";
import academicLeadershipImg from "@/assets/academic-leadership.jpg";
import { SectionHeader, StatusPill } from "@/components/ui/tactile-primitives";

const leadershipAreas = [
  {
    icon: BookOpen,
    code: "CARD 01",
    title: "Curriculum & Program Design",
    description:
      "Designing and refining industry-aligned technical curricula, programming courses and structured learning pathways for undergraduate and postgraduate programs.",
  },
  {
    icon: Users,
    code: "CARD 02",
    title: "Faculty & Trainer Development",
    description:
      "Coordinating technical training initiatives, faculty development activities and knowledge-sharing programs to strengthen teaching effectiveness and technical capabilities.",
  },
  {
    icon: ClipboardCheck,
    code: "CARD 03",
    title: "Academic & Examination Administration",
    description:
      "Managing academic operations, examination responsibilities, institutional coordination and examination logistics with a focus on compliance and operational efficiency.",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    code: "CARD 04",
    title: "Training & Placement Operations",
    description:
      "Leading employability initiatives, placement preparation, technical training programs and structured assessments aligned with industry hiring requirements.",
  },
  {
    icon: GraduationCap,
    code: "CARD 05",
    title: "Student Mentorship & Development",
    description:
      "Mentoring learners in programming, competitive coding, technical problem-solving and career preparation, with an emphasis on practical skills and placement readiness.",
  },
  {
    icon: Handshake,
    code: "CARD 06",
    title: "Industry Collaboration & Engagement",
    description:
      "Connecting academic learning with industry expectations through employability initiatives, practical projects, technical assessments and industry-oriented training.",
  },
];

const featuredMetrics = [
  { value: "UG - PG", label: "Curriculum", highlight: false },
  { value: "HOD", label: "Academic Leadership", highlight: false },
  { value: "T&P", label: "Training & Placement", highlight: true },
];

const AcademicLeadershipSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });

  return (
    <section
      id="leadership"
      className="section-padding relative overflow-hidden bg-background transition-colors duration-300"
    >
      <div className="section-container relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            indexLabel="04"
            eyebrow="Academic & Institutional Impact"
            icon={Award}
            title={
              <>
                Academic &amp; Institutional{" "}
                <span className="ink-emerald">Leadership</span>
              </>
            }
            subtitle="Driving academic excellence through curriculum development, technical training, institutional administration and industry-aligned student development."
          />
        </motion.div>

        {/* Featured Academic & Technical Leadership Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="tactile-card card-topline-emerald rounded-3xl overflow-hidden mb-8 sm:mb-10"
        >
          <div className="grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[300px] bg-[var(--surface-recessed)] overflow-hidden min-w-0">
              <img
                src={academicLeadershipImg}
                alt="Sunlit university engineering lecture hall and technical curriculum study workspace"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-7 p-5 sm:p-7 md:p-8 flex flex-col justify-between gap-5 min-w-0">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <StatusPill tone="gold">
                    <Award className="w-3 h-3" />
                    <span>Academic &amp; Technical Leadership</span>
                  </StatusPill>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Higher Education &amp; Training
                  </span>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl md:text-[1.65rem] font-semibold text-foreground leading-snug">
                  Connecting Academic Excellence with Industry-Ready Technical Skills
                </h3>

                <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                  Leading academic and technical training initiatives through curriculum development, faculty coordination, examination administration, student mentorship and placement-focused learning.
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] grid grid-cols-3 divide-x divide-[var(--surface-border)] py-3 shadow-xs">
                {featuredMetrics.map((metric) => (
                  <div key={metric.label} className="px-1.5 sm:px-2 text-center min-w-0">
                    <div
                      className={`font-sans text-sm sm:text-lg font-bold leading-tight ${
                        metric.highlight ? "ink-emerald" : "text-foreground"
                      }`}
                    >
                      {metric.value}
                    </div>
                    <div className="font-mono text-[8.5px] sm:text-[9.5px] uppercase tracking-wider text-muted-foreground mt-1 leading-tight">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Six Academic Leadership Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {leadershipAreas.map((area, index) => {
            const IconComponent = area.icon;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.12 + index * 0.05 }}
                className="group tactile-card tactile-card-interactive rounded-2xl p-5 sm:p-6 flex items-start gap-3.5 h-full min-w-0"
              >
                <div className="w-9 h-9 rounded-xl tactile-inset flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <IconComponent className="w-4 h-4 ink-emerald" />
                </div>
                <div className="min-w-0 space-y-1.5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {area.code}
                  </div>
                  <h3 className="font-heading text-base sm:text-[17px] font-semibold text-foreground leading-snug">
                    {area.title}
                  </h3>
                  <p className="text-xs sm:text-[13.5px] text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AcademicLeadershipSection;
