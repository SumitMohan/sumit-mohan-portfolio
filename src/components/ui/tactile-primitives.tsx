import * as React from "react";
import { motion, useInView } from "framer-motion";
import { ChevronRight, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type StatusTone = "emerald" | "gold" | "cobalt" | "crimson" | "stone";

const toneClassMap: Record<StatusTone, string> = {
  emerald: "pill-emerald",
  gold: "pill-gold",
  cobalt: "pill-cobalt",
  crimson: "pill-crimson",
  stone: "pill-stone",
};

interface StatusPillProps {
  tone?: StatusTone;
  pulse?: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Tactile pill badge matching the instrumentation status tags (SAFE, LIVE, TARGET).
 */
export const StatusPill = ({
  tone = "emerald",
  pulse = false,
  children,
  className,
}: StatusPillProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-[0.08em] leading-none shrink-0",
        toneClassMap[tone],
        className
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2 shrink-0">
          <span
            className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
            style={{ backgroundColor: "currentColor" }}
          />
          <span
            className="relative inline-flex rounded-full h-2 w-2"
            style={{ backgroundColor: "currentColor" }}
          />
        </span>
      )}
      <span className="inline-flex items-center gap-1.5">{children}</span>
    </span>
  );
};

interface SectionHeaderProps {
  eyebrow: string;
  indexLabel?: string;
  icon?: LucideIcon;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

/**
 * Unified editorial section header with mono index eyebrow and tight heading scale.
 */
export const SectionHeader = ({
  eyebrow,
  indexLabel,
  icon: Icon,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeaderProps) => {
  const isCentered = align === "center";
  return (
    <div
      className={cn(
        isCentered ? "text-center max-w-3xl mx-auto mb-10 sm:mb-12" : "text-left mb-8 sm:mb-10",
        className
      )}
    >
      <div className={cn("mb-4", isCentered ? "flex justify-center" : "flex justify-start")}>
        <span className="section-badge">
          {indexLabel && (
            <span className="ink-emerald font-bold">{indexLabel}</span>
          )}
          {indexLabel && (
            <span className="text-muted-foreground/50">/</span>
          )}
          {Icon && <Icon className="w-3.5 h-3.5 ink-emerald shrink-0" />}
          <span>{eyebrow}</span>
        </span>
      </div>

      <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-foreground mb-3.5 leading-[1.08] tracking-[-0.025em]">
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "text-sm sm:text-base md:text-[17px] text-muted-foreground leading-relaxed",
            isCentered && "max-w-2xl mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export interface SegmentedTabItem {
  id: string;
  label: string;
  count?: number | string;
}

interface SegmentedTabsProps {
  items: SegmentedTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  layoutId: string;
  tone?: "gold" | "card";
  className?: string;
}

/**
 * Tactile pill switcher inspired by the Summary | Calendar segmented control.
 */
export const SegmentedTabs = ({
  items,
  activeId,
  onChange,
  layoutId,
  tone = "gold",
  className,
}: SegmentedTabsProps) => {
  const shouldWrap = items.length >= 3;
  return (
    <div
      className={cn(
        "inline-flex items-center p-1 border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/55 dark:ring-white/5 bg-[var(--surface-card)] shadow-xs max-w-full",
        shouldWrap
          ? "flex-wrap justify-center gap-1 rounded-2xl sm:rounded-full"
          : "rounded-full overflow-x-auto no-scrollbar",
        className
      )}
      role="tablist"
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={cn(
              "relative px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-[13px] font-semibold rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isActive
                ? tone === "gold"
                  ? "text-[var(--status-gold-ink)]"
                  : "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {isActive && (
              <motion.div
                layoutId={layoutId}
                className={cn(
                  "absolute inset-0 rounded-full border",
                  tone === "gold"
                    ? "bg-[var(--status-gold-bg)] border-[var(--status-gold-border)]"
                    : "bg-[var(--surface-recessed)] border-[var(--surface-border-strong)]"
                )}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span>{item.label}</span>
              {item.count !== undefined && (
                <span className="text-[10px] font-mono opacity-75 tabular-nums">
                  {item.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
};

/**
 * Smooth viewport-triggered count-up readout for standalone KPI values
 * (supports integers, commas like 5,000+, K+ suffixes like 10K+, and %ile).
 */
export const AnimatedMetricValue = ({
  value,
  className,
}: {
  value: string;
  className?: string;
}) => {
  const ref = React.useRef<HTMLSpanElement>(null);
  const hasCompletedRef = React.useRef(false);
  const isInView = useInView(ref, { once: true, amount: 0.05 });

  const parsed = React.useMemo(() => {
    const match = value
      .trim()
      .match(/^(\d[\d,]*)(\s*(?:%ile|[A-Za-z%+]+)*)$/);
    if (!match) return null;
    const rawNumber = match[1];
    const target = parseInt(rawNumber.replace(/,/g, ""), 10);
    if (Number.isNaN(target) || target <= 0) return null;
    return {
      target,
      suffix: match[2] || "",
      hasComma: rawNumber.includes(","),
    };
  }, [value]);

  const [rendered, setRendered] = React.useState<string>(value);

  React.useEffect(() => {
    hasCompletedRef.current = false;
    setRendered(value);
  }, [value]);

  React.useEffect(() => {
    if (!isInView || !parsed || hasCompletedRef.current) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      hasCompletedRef.current = true;
      setRendered(value);
      return;
    }

    let rafId = 0;
    const duration = 850;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * parsed.target);
      const formatted = parsed.hasComma
        ? current.toLocaleString("en-US")
        : String(current);
      setRendered(`${formatted}${parsed.suffix}`);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        hasCompletedRef.current = true;
        setRendered(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, parsed, value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {rendered}
    </span>
  );
};

interface ArcGaugeProps {
  value: number;
  displayValue: string;
  sublabel?: string;
  size?: number;
  strokeWidth?: number;
  tone?: "emerald" | "gold";
  className?: string;
}

/**
 * Horseshoe semi-circular SVG telemetry gauge with rounded caps and terminal marker dot.
 */
export const ArcGauge = ({
  value,
  displayValue,
  sublabel,
  size = 176,
  strokeWidth = 11,
  tone = "emerald",
  className,
}: ArcGaugeProps) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const clamped = Math.max(0, Math.min(100, value));
  const center = size / 2;
  const radius = center - strokeWidth - 6;

  // Horseshoe arc spanning 240 degrees (from 150deg to 390deg)
  const startAngleDeg = 150;
  const totalSweepDeg = 240;
  const activeSweepDeg = (clamped / 100) * totalSweepDeg;
  const endAngleDeg = startAngleDeg + totalSweepDeg;
  const activeEndDeg = startAngleDeg + activeSweepDeg;

  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const pointOnCircle = (deg: number) => ({
    x: center + radius * Math.cos(toRad(deg)),
    y: center + radius * Math.sin(toRad(deg)),
  });

  const describeArc = (startDeg: number, sweepDeg: number) => {
    const start = pointOnCircle(startDeg);
    const end = pointOnCircle(startDeg + sweepDeg);
    const largeArcFlag = sweepDeg > 180 ? 1 : 0;
    return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
  };

  const trackPath = describeArc(startAngleDeg, totalSweepDeg);
  const activePath = activeSweepDeg > 0.5 ? describeArc(startAngleDeg, activeSweepDeg) : "";
  const dotPos = pointOnCircle(activeEndDeg);

  const strokeColor =
    tone === "emerald" ? "var(--status-emerald-ink)" : "var(--status-gold-ink)";
  const trackColor =
    tone === "emerald" ? "var(--status-emerald-bg)" : "var(--status-gold-bg)";
  const viewEnd = pointOnCircle(endAngleDeg);
  void viewEnd;

  return (
    <div
      ref={ref}
      className={cn("relative inline-flex items-center justify-center select-none", className)}
      style={{ width: size, height: size * 0.88 }}
    >
      {/* Subtle luminous radial glow inside the gauge */}
      <div
        className="absolute inset-4 rounded-full blur-2xl opacity-25 pointer-events-none"
        style={{ backgroundColor: strokeColor }}
      />

      <svg
        width={size}
        height={size * 0.88}
        viewBox={`0 0 ${size} ${size * 0.88}`}
        className="overflow-visible relative z-10"
        aria-label={`${displayValue} ${sublabel || ""}`}
      >
        <path
          d={trackPath}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {activePath && (
          <>
            <motion.path
              d={activePath}
              fill="none"
              stroke={strokeColor}
              strokeWidth={strokeWidth + 6}
              strokeLinecap="round"
              opacity={0.14}
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d={activePath}
              fill="none"
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </>
        )}
        <motion.circle
          cx={dotPos.x}
          cy={dotPos.y}
          r={strokeWidth * 0.56}
          fill={strokeColor}
          stroke="var(--surface-card)"
          strokeWidth={2.5}
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ delay: 0.9, type: "spring", stiffness: 280, damping: 18 }}
          style={{ transformOrigin: `${dotPos.x}px ${dotPos.y}px` }}
        />
      </svg>

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pt-2 text-center px-5">
        <span
          className="font-sans text-2xl sm:text-[1.7rem] font-bold tracking-tight tabular-nums leading-none"
          style={{ color: strokeColor }}
        >
          <AnimatedMetricValue value={displayValue} />
        </span>
        {sublabel && (
          <span className="mt-1.5 text-[10px] font-mono font-semibold text-muted-foreground tracking-normal tabular-nums leading-tight max-w-[112px]">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
};

interface TactileActionRowProps {
  icon: LucideIcon;
  label: string;
  sublabel?: string;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  trailing?: React.ReactNode;
  className?: string;
}

/**
 * Tactile full-width action row with stone icon tile and trailing chevron.
 */
export const TactileActionRow = ({
  icon: Icon,
  label,
  sublabel,
  onClick,
  href,
  external = false,
  trailing,
  className,
}: TactileActionRowProps) => {
  const inner = (
    <>
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl tactile-inset flex items-center justify-center shrink-0 text-foreground group-hover:scale-105 transition-transform">
          <Icon className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex-1 text-left">
          <div className="text-[13px] sm:text-sm font-bold text-foreground leading-snug break-words">
            {label}
          </div>
          {sublabel && (
            <div className="text-[11px] sm:text-xs font-mono text-muted-foreground truncate mt-0.5">
              {sublabel}
            </div>
          )}
        </div>
      </div>
      <div className="shrink-0 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all">
        {trailing || <ChevronRight className="w-4 h-4" />}
      </div>
    </>
  );

  const baseClass = cn(
    "group w-full min-w-0 flex items-center justify-between gap-2.5 sm:gap-3 px-3 sm:px-3.5 py-2.5 sm:py-3 rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-card)] hover:bg-[var(--surface-hover)] hover:border-[var(--status-emerald-ink)]/60 shadow-xs transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    className
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={baseClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {inner}
    </button>
  );
};
