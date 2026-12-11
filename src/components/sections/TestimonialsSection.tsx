import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, Star } from "lucide-react";
import { SectionHeader } from "@/components/ui/tactile-primitives";

const testimonials = [
  {
    quote:
      "Sumit's GenAI expertise is exceptional. His work on Astromology.com demonstrates a deep understanding of RAG pipelines and production-grade AI system design.",
    author: "AI/ML Community Peer",
    role: "Senior AI Engineer",
    initial: "AE",
  },
  {
    quote:
      "The Code2Crack platform transformed how our students practice coding. The AI-powered tutoring and analytics are spot on.",
    author: "Engineering Student",
    role: "Placed at Top MNC, Class of 2024",
    initial: "ES",
  },
  {
    quote:
      "A visionary builder in AI and EdTech. His ability to take ideas from research to production deployment is remarkable.",
    author: "Industry Collaborator",
    role: "CTO, Tech Startup",
    initial: "CT",
  },
];

const TestimonialsSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.02 });

  return (
    <section className="section-padding relative overflow-hidden bg-background transition-colors duration-300">
      <div className="section-container relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            indexLabel="09"
            eyebrow="Community Feedback"
            icon={Star}
            title={
              <>
                What People <span className="ink-emerald">Say</span>
              </>
            }
            subtitle="Feedback from peers, students, and collaborators across the tech community."
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-5 max-w-5xl mx-auto">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="tactile-card tactile-card-interactive rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-amber-500 text-amber-500 dark:fill-amber-400 dark:text-amber-400"
                      />
                    ))}
                  </div>
                  <Quote className="w-4 h-4 text-muted-foreground/40" />
                </div>

                <p className="text-foreground/85 text-sm sm:text-[15px] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[var(--surface-border)]">
                <div className="w-10 h-10 rounded-xl tactile-inset flex items-center justify-center font-mono text-xs font-bold ink-emerald shrink-0">
                  {item.initial}
                </div>
                <div className="min-w-0">
                  <div className="font-heading font-bold text-sm text-foreground truncate">
                    {item.author}
                  </div>
                  <div className="text-xs font-mono text-muted-foreground truncate">
                    {item.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
