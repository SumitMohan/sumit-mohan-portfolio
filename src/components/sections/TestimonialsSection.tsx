import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Linkedin,
  MessageSquareQuote,
  Pause,
  Play,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/tactile-primitives";
import { publishedTestimonials } from "@/data/testimonials";

const AUTOPLAY_INTERVAL_MS = 6500;
const SWIPE_THRESHOLD_PX = 40;

const TestimonialsSection = () => {
  const items = publishedTestimonials;
  const total = items.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [isAutoPlaying, setIsAutoPlaying] = useState(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        setIsAutoPlaying(false);
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const goTo = useCallback(
    (nextIndex: number, pauseAutoplay = false) => {
      if (total <= 1) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setDirection(nextIndex >= activeIndex ? 1 : -1);
      setActiveIndex(wrapped);
      if (pauseAutoplay) {
        setIsAutoPlaying(false);
      }
    },
    [activeIndex, total]
  );

  const handlePrev = useCallback(
    (manual = true) => goTo(activeIndex - 1, manual),
    [activeIndex, goTo]
  );

  const handleNext = useCallback(
    (manual = true) => goTo(activeIndex + 1, manual),
    [activeIndex, goTo]
  );

  useEffect(() => {
    if (
      prefersReducedMotion ||
      !isAutoPlaying ||
      isHovered ||
      isFocused ||
      total <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isAutoPlaying, isHovered, isFocused, total]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || total <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
      if (delta < 0) {
        handleNext(true);
      } else {
        handlePrev(true);
      }
    }
  };

  const current = items[activeIndex];

  return (
    <section
      id="recommendations"
      className="section-padding relative overflow-hidden bg-background transition-colors duration-300"
      aria-label="Professional Recommendations"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          indexLabel="09"
          eyebrow="Professional Recommendations"
          icon={MessageSquareQuote}
          title={
            <>
              <span className="block">Trusted by People.</span>
              <span className="block mt-0.5 ink-emerald">Defined by Impact.</span>
            </>
          }
          subtitle="Perspectives from colleagues, learners and collaborators I've worked with."
        />

        {total === 0 ? (
          /* Honest unpublished state when no verified recommendations are populated yet */
          <div className="max-w-[900px] mx-auto tactile-card card-topline-emerald rounded-3xl p-6 sm:p-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full pill-emerald font-mono text-[10.5px] font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Endorsements Pending Publication</span>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Verified recommendations from colleagues, students, and collaborators are published here only with explicit reviewer attribution and permission.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/in/sumit-mohan-ai-architect"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-full btn-obsidian text-xs sm:text-sm font-semibold w-full sm:w-auto"
              >
                <Linkedin className="w-4 h-4" />
                <span>View LinkedIn Profile</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>
        ) : (
          /* Single-Card Auto-Sliding Recommendation Carousel */
          <div
            className="max-w-[900px] mx-auto space-y-5"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setIsFocused(true)}
            onBlurCapture={() => setIsFocused(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") handlePrev(true);
              if (e.key === "ArrowRight") handleNext(true);
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Recommendations carousel"
          >
            <div className="tactile-card card-topline-emerald luminous-sheen rounded-3xl overflow-hidden">
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.article
                  key={current.id}
                  custom={direction}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: direction > 0 ? 24 : -24 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: direction > 0 ? -24 : 24 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="p-5 sm:p-8 lg:p-10 space-y-6"
                >
                  {/* Top Meta Row: Category, Quote Icon, Optional Rating */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-xl tactile-inset flex items-center justify-center shrink-0">
                        <Quote className="w-3.5 h-3.5 ink-emerald" />
                      </span>
                      <span className="px-2.5 py-1 rounded-full pill-emerald font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-wider truncate">
                        {current.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      {typeof current.rating === "number" && current.rating > 0 && (
                        <div
                          className="flex items-center gap-0.5"
                          aria-label={`${current.rating} out of 5 rating`}
                        >
                          {Array.from({ length: Math.min(5, current.rating) }).map(
                            (_, idx) => (
                              <Star
                                key={idx}
                                className="w-3.5 h-3.5 fill-amber-500 text-amber-500 dark:fill-amber-400 dark:text-amber-400"
                              />
                            )
                          )}
                        </div>
                      )}
                      <span className="px-2.5 py-1 rounded-full border border-[var(--surface-border)] bg-[var(--surface-canvas)] font-mono text-[10.5px] font-semibold text-muted-foreground tabular-nums">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(total).padStart(2, "0")}
                      </span>
                    </div>
                  </div>

                  {/* Recommendation Quote */}
                  <blockquote className="text-foreground/90 text-base sm:text-[1.125rem] leading-[1.7] max-w-[68ch] font-normal">
                    &ldquo;{current.testimonial}&rdquo;
                  </blockquote>

                  {/* Reviewer Identity & Optional Verified Source */}
                  <div className="pt-5 border-t border-[var(--surface-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      {current.profileImage ? (
                        <img
                          src={current.profileImage}
                          alt={
                            current.anonymous
                              ? "Reviewer avatar"
                              : current.reviewerName
                          }
                          className="w-11 h-11 rounded-xl object-cover border border-[var(--status-emerald-border)] shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-xl tactile-inset flex items-center justify-center font-mono text-xs font-bold ink-emerald shrink-0">
                          {current.initials ||
                            current.reviewerName
                              .split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)
                              .toUpperCase()}
                        </div>
                      )}

                      <div className="min-w-0">
                        <div className="font-heading font-bold text-base text-foreground leading-snug">
                          {current.anonymous
                            ? "Anonymous Reviewer"
                            : current.reviewerName}
                        </div>
                        <div className="text-xs font-mono text-muted-foreground leading-snug mt-0.5 break-words">
                          {current.designation}
                          {current.organization ? ` · ${current.organization}` : ""}
                        </div>
                      </div>
                    </div>

                    {current.sourceUrl && (
                      <a
                        href={current.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface-canvas)] text-[11px] font-mono font-semibold text-foreground hover:border-[var(--status-emerald-ink)]/55 transition-colors self-start sm:self-center shrink-0"
                      >
                        <span>{current.sourceLabel || "Verified Source"}</span>
                        <ExternalLink className="w-3 h-3 ink-emerald" />
                      </a>
                    )}
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            {/* Navigation Controls (hidden automatically when only 1 recommendation exists) */}
            {total > 1 && (
              <div className="flex items-center justify-between gap-4 px-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePrev(true)}
                    aria-label="Previous recommendation"
                    className="w-11 h-11 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-center text-foreground hover:border-[var(--status-emerald-ink)]/55 transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNext(true)}
                    aria-label="Next recommendation"
                    className="w-11 h-11 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-center text-foreground hover:border-[var(--status-emerald-ink)]/55 transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Clickable Pagination Dots */}
                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Recommendation slides"
                >
                  {items.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View recommendation ${idx + 1} of ${total}`}
                        onClick={() => goTo(idx, true)}
                        className={`h-2.5 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          isActive
                            ? "w-7 bg-[var(--status-emerald-ink)]"
                            : "w-2.5 bg-[var(--surface-border-strong)] hover:bg-muted-foreground"
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Auto-play Toggle */}
                {!prefersReducedMotion && (
                  <button
                    type="button"
                    onClick={() => setIsAutoPlaying((prev) => !prev)}
                    aria-label={
                      isAutoPlaying
                        ? "Pause automatic recommendations"
                        : "Play automatic recommendations"
                    }
                    className="w-11 h-11 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-center text-foreground hover:border-[var(--status-emerald-ink)]/55 transition-colors shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {isAutoPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 translate-x-[0.5px]" />
                    )}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
