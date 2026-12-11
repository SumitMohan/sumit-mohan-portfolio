import { motion } from "framer-motion";
import { Briefcase, BookOpen, Users, Rocket, GraduationCap } from "lucide-react";
import { AnimatedMetricValue } from "@/components/ui/tactile-primitives";

const metrics = [
  { icon: Briefcase, value: "7+", label: "Years Experience" },
  { icon: BookOpen, value: "6", label: "Publications" },
  { icon: Users, value: "10K+", label: "Users Served" },
  { icon: Rocket, value: "2", label: "Live Products" },
  { icon: GraduationCap, value: "99%", label: "GATE Percentile" },
];

const TrustSection = () => {
  return (
    <section className="relative pb-6 sm:pb-10 bg-background">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-border)] shadow-[var(--shadow-card)] overflow-hidden"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              const isLast = index === metrics.length - 1;
              return (
                <div
                  key={metric.label}
                  className={`luminous-sheen flex items-center gap-3 px-4 py-4 sm:py-5 bg-[var(--surface-card)] hover:bg-[var(--surface-hover)] transition-colors justify-start sm:justify-center ${
                    isLast ? "col-span-2 sm:col-span-2 lg:col-span-1 justify-center" : ""
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl tactile-inset flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 ink-emerald" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-lg sm:text-xl font-bold font-sans text-foreground leading-none tabular-nums">
                      <AnimatedMetricValue value={metric.value} />
                    </span>
                    <span className="text-[10px] font-mono font-semibold text-muted-foreground uppercase tracking-wider mt-1 truncate">
                      {metric.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustSection;
