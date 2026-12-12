import { ArrowRight, CheckCircle2, Cpu, Layers, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader, StatusPill } from "@/components/ui/tactile-primitives";
import { BrowserFrame, ScreenshotPlaceholder } from "@/components/projects/BrowserFrame";
import type { CaseStudyData } from "@/data/projects/types";

interface FeatureShowcaseProps {
  project: CaseStudyData;
}

export const FeatureShowcase = ({ project }: FeatureShowcaseProps) => {
  return (
    <section id="case-capabilities" className="section-padding bg-background">
      <div className="section-container space-y-10">
        <SectionHeader
          indexLabel="03"
          eyebrow="Core Product Capabilities"
          icon={Layers}
          align="left"
          className="mb-4 sm:mb-6"
          title={
            <>
              Production Modules &amp;{" "}
              <span className="case-accent-text">System Capabilities</span>
            </>
          }
          subtitle={`Deep functional and technical breakdown of all ${project.capabilities.length} core engineering pillars operating inside ${project.name}.`}
        />

        <div className="space-y-6">
          {project.capabilities.map((cap, capIdx) => {
            const hasVisual = Boolean(cap.screenshot || cap.placeholderNote);
            return (
              <motion.article
                key={cap.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.42, delay: capIdx % 2 === 0 ? 0 : 0.06 }}
                className={`tactile-card tactile-card-interactive luminous-sheen rounded-3xl overflow-hidden ${
                  cap.emphasis
                    ? project.themeVariant === "code2crack"
                      ? "card-topline-cyan ring-1 ring-[var(--case-accent-border)]"
                      : "card-topline-gold ring-1 ring-[var(--case-accent-border)]"
                    : ""
                }`}
              >
                {/* Capability Header Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-7 py-3.5 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="px-2.5 py-0.5 rounded-lg case-accent-pill font-mono text-xs font-bold tabular-nums shrink-0">
                      {cap.number}
                    </span>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-foreground truncate">
                      {cap.title}
                    </h3>
                  </div>

                  {cap.emphasis && (
                    <StatusPill tone="emerald">Key Differentiator</StatusPill>
                  )}
                </div>

                {/* Main Split or Full Body */}
                <div className="p-5 sm:p-7 space-y-6">
                  <div
                    className={
                      hasVisual
                        ? "grid lg:grid-cols-12 gap-6 lg:gap-8 items-start"
                        : "space-y-4"
                    }
                  >
                    {/* Narrative & Bullet Specs */}
                    <div
                      className={
                        hasVisual ? "lg:col-span-6 space-y-4 min-w-0" : "space-y-4"
                      }
                    >
                      <p className="text-sm sm:text-[15px] text-foreground/90 leading-relaxed font-medium">
                        {cap.summary}
                      </p>

                      <ul className="space-y-2">
                        {cap.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 case-accent-text shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {cap.technicalDifferentiator && (
                        <div className="rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-canvas)] p-3.5 space-y-1">
                          <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider case-accent-text">
                            <Cpu className="w-3.5 h-3.5" />
                            <span>Technical Differentiation</span>
                          </div>
                          <p className="text-xs sm:text-[13px] text-foreground/90 leading-relaxed">
                            {cap.technicalDifferentiator}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Visual: Real Screenshot or Honest Placeholder */}
                    {hasVisual && (
                      <div className="lg:col-span-6 min-w-0">
                        {cap.screenshot ? (
                          <BrowserFrame
                            src={cap.screenshot.src}
                            alt={cap.screenshot.alt}
                            urlLabel={project.domainDisplay}
                            caption={cap.screenshot.caption}
                          />
                        ) : (
                          <ScreenshotPlaceholder
                            title={`${cap.title} View`}
                            neededAsset="Authenticated Production Capture"
                            description={cap.placeholderNote || ""}
                          />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Optional Dedicated Pipeline Flow Diagram (e.g. ARIA RAG, Judge0, Kundli, Tara RAG) */}
                  {cap.flowDiagram && (
                    <div className="rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-canvas)] p-4 sm:p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="font-heading text-sm font-bold text-foreground">
                            {cap.flowDiagram.title}
                          </div>
                          {cap.flowDiagram.subtitle && (
                            <div className="font-mono text-[11px] text-muted-foreground">
                              {cap.flowDiagram.subtitle}
                            </div>
                          )}
                        </div>
                        <span className="font-mono text-[10.5px] px-2.5 py-1 rounded-full case-accent-pill font-semibold">
                          {cap.flowDiagram.nodes.length}-Step Flow
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {cap.flowDiagram.nodes.map((node, idx) => (
                          <div
                            key={node.label}
                            className="relative rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] p-3 flex items-start justify-between gap-2"
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono text-[10px] font-bold case-accent-text tabular-nums">
                                  0{idx + 1}
                                </span>
                                <span className="text-xs font-bold text-foreground truncate">
                                  {node.label}
                                </span>
                              </div>
                              <p className="text-[11px] text-muted-foreground leading-snug">
                                {node.detail}
                              </p>
                            </div>
                            {idx < cap.flowDiagram!.nodes.length - 1 && (
                              <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/50 shrink-0 mt-0.5" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {cap.title.toLowerCase().includes("palmistry") && (
                    <div className="rounded-xl border border-[var(--surface-border)] bg-[var(--surface-recessed)] px-3.5 py-2.5 flex items-center gap-2 text-xs text-muted-foreground">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>
                        Automated MediaPipe landmark detection extracts structural palm geometry only; readings follow traditional Hasta Samudrika Shastra and do not constitute medical or scientifically validated forecasts.
                      </span>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
