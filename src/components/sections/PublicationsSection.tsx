import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FileText, GraduationCap, Copy, Check, Award, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { SectionHeader, SegmentedTabs, StatusPill } from "@/components/ui/tactile-primitives";

interface PublicationItem {
  title: string;
  category: "sci" | "scopus" | "ugc";
  categoryLabel: string;
  impact?: string;
  year: string;
  venue: string;
  citation: string;
}

const allPublications: PublicationItem[] = [
  {
    title: "COVID-19 Impact Prediction Using Hybrid ML Models",
    category: "sci",
    categoryLabel: "SCI-Indexed",
    impact: "Impact Factor: 7",
    year: "2021",
    venue: "SCI-Indexed International Journal",
    citation:
      "Mohan, S., et al. (2021). COVID-19 Impact Prediction Using Hybrid ML Models. International Journal of Advanced Research.",
  },
  {
    title: "Self-Driving Car - Lane Detection and Collision Prevention",
    category: "scopus",
    categoryLabel: "Scopus-Indexed",
    year: "2022",
    venue: "Scopus-Indexed Conference Proceedings",
    citation:
      "Mohan, S., et al. (2022). Self-Driving Car - Lane Detection and Collision Prevention. IEEE/Scopus Indexed.",
  },
  {
    title: "COVID-19 Impact on Academics - A Sentiment Analysis Approach",
    category: "scopus",
    categoryLabel: "Scopus-Indexed",
    year: "2021",
    venue: "Scopus-Indexed Journal of Educational Computing",
    citation:
      "Mohan, S., et al. (2021). COVID-19 Impact on Academics - A Sentiment Analysis Approach. Scopus.",
  },
  {
    title: "Advanced Collision Prevention System Using Machine Vision",
    category: "scopus",
    categoryLabel: "Scopus-Indexed",
    year: "2020",
    venue: "Scopus-Indexed Machine Vision Series",
    citation:
      "Mohan, S., et al. (2020). Advanced Collision Prevention System Using Machine Vision. Scopus.",
  },
  {
    title: "Optimized Dynamic Round Robin Scheduling",
    category: "ugc",
    categoryLabel: "UGC-Care",
    year: "2019",
    venue: "UGC-Care Approved Journal",
    citation:
      "Mohan, S. (2019). Optimized Dynamic Round Robin Scheduling. UGC-Care Journal.",
  },
  {
    title: "Optimal Time Quantum Selection for Dynamic Round Robin",
    category: "ugc",
    categoryLabel: "UGC-Care",
    year: "2018",
    venue: "UGC-Care Approved Journal",
    citation:
      "Mohan, S. (2018). Optimal Time Quantum Selection for Dynamic Round Robin. UGC-Care Journal.",
  },
];

const categoryTabs = [
  { id: "all", label: "All Papers", count: 6 },
  { id: "sci", label: "SCI-Indexed", count: 1 },
  { id: "scopus", label: "Scopus", count: 3 },
  { id: "ugc", label: "UGC-Care", count: 2 },
];

const categoryTone: Record<PublicationItem["category"], "gold" | "emerald" | "cobalt"> = {
  sci: "gold",
  scopus: "emerald",
  ugc: "cobalt",
};

const PublicationsSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [copiedTitle, setCopiedTitle] = useState<string | null>(null);

  const visibleItems =
    activeCategory === "all"
      ? allPublications
      : allPublications.filter((p) => p.category === activeCategory);

  const handleCopyCitation = (item: PublicationItem) => {
    navigator.clipboard.writeText(item.citation);
    setCopiedTitle(item.title);
    toast.success("Citation copied to clipboard!");
    setTimeout(() => setCopiedTitle(null), 2000);
  };

  return (
    <section
      id="publications"
      className="section-padding relative overflow-hidden bg-background transition-colors duration-300"
    >
      <div className="section-container relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <SectionHeader
            indexLabel="07"
            eyebrow="Academic Contributions"
            icon={GraduationCap}
            className="mb-6 sm:mb-7"
            title={
              <>
                Research &amp; <span className="ink-emerald">Publications</span>
              </>
            }
            subtitle="Peer-reviewed papers spanning machine learning, computer vision, and sentiment analysis."
          />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <SegmentedTabs
              items={categoryTabs}
              activeId={activeCategory}
              onChange={setActiveCategory}
              layoutId="pub-filter-tab"
              tone="gold"
            />
            <a
              href="https://scholar.google.com/citations?user=EVVD-Z0AAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full tactile-card text-xs font-semibold text-foreground hover:border-[var(--surface-border-strong)] transition-colors"
            >
              <GraduationCap className="w-3.5 h-3.5 ink-emerald" />
              <span>Google Scholar (100+ Citations)</span>
              <ExternalLink className="w-3 h-3 text-muted-foreground" />
            </a>
          </div>
        </motion.div>

        {/* Publications Sheet */}
        <div className="max-w-4xl mx-auto tactile-card rounded-3xl overflow-hidden">
          <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]/70">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground">
              Peer-Reviewed Index
            </span>
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {visibleItems.length} {visibleItems.length === 1 ? "paper" : "papers"}
            </span>
          </div>

          <div className="divide-y divide-[var(--surface-border)]">
            {visibleItems.map((item) => {
              const isCopied = copiedTitle === item.title;
              return (
                <div
                  key={item.title}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 hover:bg-[var(--surface-hover)]/60 transition-colors"
                >
                  <div className="flex items-start gap-3.5 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-xl tactile-inset flex items-center justify-center shrink-0 mt-0.5">
                      <FileText className="w-4 h-4 ink-emerald" />
                    </div>
                    <div className="min-w-0 space-y-1.5">
                      <h3 className="font-heading text-sm sm:text-[15px] font-bold text-foreground leading-snug">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusPill tone={categoryTone[item.category]}>
                          {item.categoryLabel}
                        </StatusPill>
                        <span className="text-[11px] font-mono text-muted-foreground">
                          {item.venue}
                        </span>
                        <span className="text-[10.5px] font-mono font-bold px-2 py-0.5 rounded-md pill-stone tabular-nums">
                          {item.year}
                        </span>
                        {item.impact && (
                          <StatusPill tone="gold">
                            <Award className="w-3 h-3" />
                            {item.impact}
                          </StatusPill>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyCitation(item)}
                    className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] hover:bg-[var(--surface-recessed)] text-xs font-semibold text-foreground transition-colors shrink-0 shadow-xs"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 ink-emerald" />
                        <span className="ink-emerald font-bold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                        <span>Copy Citation</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PublicationsSection;
