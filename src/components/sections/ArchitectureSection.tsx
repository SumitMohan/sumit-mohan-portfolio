import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Cpu } from "lucide-react";
import InteractiveHeroPipeline from "./InteractiveHeroPipeline";
import { SectionHeader } from "@/components/ui/tactile-primitives";

const ArchitectureSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });

  return (
    <section
      id="architecture"
      className="section-padding relative overflow-hidden bg-background transition-colors duration-300"
    >
      <div className="section-container relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            indexLabel="01"
            eyebrow="System Architecture"
            icon={Cpu}
            title={
              <>
                Production AI Pipelines &amp;{" "}
                <span className="ink-emerald">Engine Architectures</span>
              </>
            }
            subtitle="Interactive breakdown of the production AI, multi-language execution, vision proctoring, and hybrid RAG architectures powering www.code2crack.com and www.astromology.com."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.12 }}
        >
          <InteractiveHeroPipeline />
        </motion.div>
      </div>
    </section>
  );
};

export default ArchitectureSection;
