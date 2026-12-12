import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Images, Pause, Play } from "lucide-react";
import { BrowserFrame, ScreenshotPlaceholder } from "@/components/projects/BrowserFrame";
import type { CaseStudyData } from "@/data/projects/types";

interface ProjectGalleryProps {
  project: CaseStudyData;
}

const AUTOPLAY_INTERVAL_MS = 2500;

export const ProjectGallery = ({ project }: ProjectGalleryProps) => {
  const slides = project.gallery;
  const total = slides.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const filmstripRef = useRef<HTMLDivElement | null>(null);
  const isCode2Crack = project.themeVariant === "code2crack";

  useEffect(() => {
    setActiveIndex(0);
    setDirection(1);
  }, [project.id]);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (total === 0) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setDirection(nextIndex >= activeIndex ? 1 : -1);
      setActiveIndex(wrapped);
    },
    [activeIndex, total]
  );

  const handlePrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const handleNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  // Auto-advance slides infinitely with pause on hover/focus
  useEffect(() => {
    if (!isAutoPlaying || isHovered || isFocused || total <= 1) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, isFocused, total]);

  // Keep active filmstrip pill horizontally visible without scrolling the page vertically
  useEffect(() => {
    const container = filmstripRef.current;
    if (!container) return;
    const activeBtn = container.children[activeIndex] as HTMLElement | undefined;
    if (!activeBtn) return;

    const targetLeft =
      activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, [activeIndex]);

  if (total === 0) return null;

  const current = slides[activeIndex];
  const padIndex = (idx: number) => String(idx + 1).padStart(2, "0");

  return (
    <section
      id="case-gallery"
      className="pb-14 sm:pb-20 bg-background"
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={() => {
        if (!isHovered) setIsHovered(true);
      }}
      onMouseLeave={() => setIsHovered(false)}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={() => setIsFocused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") handlePrev();
        if (e.key === "ArrowRight") handleNext();
      }}
      tabIndex={0}
      aria-label={`${project.name} interactive screenshot tour`}
    >
      <div className="section-container space-y-6">
        {/* Section Header + Top Controls */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <Images className="w-3.5 h-3.5 case-accent-text" />
              <span>Real Product Screenshots</span>
            </div>
            <h3 className="font-heading text-2xl sm:text-[1.85rem] font-semibold text-foreground leading-tight">
              Interactive Visual Tour
            </h3>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] font-mono text-xs font-semibold text-foreground tabular-nums shadow-xs">
              {padIndex(activeIndex)} / {padIndex(total - 1)}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? "Pause automatic slideshow" : "Play automatic slideshow"}
                title={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
                className="w-9 h-9 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-center text-foreground hover:border-[var(--surface-border-strong)] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {isAutoPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 translate-x-[0.5px]" />
                )}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous screenshot"
                className="w-9 h-9 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-center text-foreground hover:border-[var(--surface-border-strong)] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next screenshot"
                className="w-9 h-9 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-center text-foreground hover:border-[var(--surface-border-strong)] transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Sliding Showcase Card */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`tactile-card rounded-3xl p-4 sm:p-6 overflow-hidden ${
            isCode2Crack ? "card-topline-cyan" : "card-topline-gold"
          }`}
        >
          <div className="grid lg:grid-cols-12 gap-5 lg:gap-7 items-center">
            {/* Left: Sliding Browser Screenshot Stage */}
            <div className="lg:col-span-8 min-w-0 overflow-hidden rounded-2xl">
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  {current.src ? (
                    <BrowserFrame
                      src={current.src}
                      alt={current.alt}
                      urlLabel={`${project.domainDisplay} · ${current.category}`}
                      priority
                    />
                  ) : current.placeholder ? (
                    <ScreenshotPlaceholder
                      title={current.placeholder.title}
                      neededAsset={current.placeholder.neededAsset}
                      description={current.placeholder.description}
                      className="min-h-[280px] sm:min-h-[340px]"
                    />
                  ) : null}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Slide Context & Stationary Controls */}
            <div className="lg:col-span-4 min-w-0 flex flex-col justify-between gap-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10.5px] font-mono font-semibold uppercase tracking-wider case-accent-pill">
                      {current.category}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-muted-foreground tabular-nums">
                      View {padIndex(activeIndex)}
                    </span>
                  </div>

                  <h4 className="font-heading text-xl sm:text-2xl font-semibold text-foreground leading-snug">
                    {current.title}
                  </h4>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {current.caption}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Stationary Progress Bar + Prev/Next Buttons */}
              <div className="space-y-3 pt-3 border-t border-[var(--surface-border)]">
                <div className="h-1.5 w-full rounded-full bg-[var(--surface-canvas)] border border-[var(--surface-border)] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${((activeIndex + 1) / total) * 100}%`,
                      backgroundColor: "var(--case-accent-ink)",
                    }}
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface-canvas)] text-xs font-semibold text-foreground hover:border-[var(--surface-border-strong)] transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full btn-obsidian text-xs font-semibold"
                  >
                    <span>Next View</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Filmstrip Selector */}
        <div
          ref={filmstripRef}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="Screenshot tour slides"
        >
          {slides.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goTo(idx)}
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-mono transition-all ${
                  isActive
                    ? "case-accent-pill font-semibold shadow-xs"
                    : "border-[var(--surface-border)] bg-[var(--surface-card)] text-muted-foreground hover:text-foreground hover:border-[var(--surface-border-strong)]"
                }`}
              >
                <span className="tabular-nums opacity-75">{padIndex(idx)}</span>
                <span>{item.category}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
