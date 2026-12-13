import { CheckCircle2, ExternalLink, Layers } from "lucide-react";
import {
  AnimatedMetricValue,
  StatusPill,
} from "@/components/ui/tactile-primitives";

interface LiveProductItem {
  name: string;
  description: string;
  status: string;
  url: string;
}

const liveProducts: LiveProductItem[] = [
  {
    name: "Astromology.com",
    description: "GenAI · RAG · AI Engineering",
    status: "LIVE PRODUCTION",
    url: "https://astromology.com/",
  },
  {
    name: "Code2Crack.com",
    description: "AI EdTech · Multi-Tenant SaaS",
    status: "LIVE PRODUCTION",
    url: "https://code2crack.com/",
  },
];

const profileStats = [
  { value: "8+", label: "YEARS EXPERIENCE" },
  { value: "6", label: "RESEARCH PAPERS" },
  { value: "2", label: "LIVE PRODUCTS" },
];

export const HeroProfileCard = () => {
  return (
    <div className="premium-bezel w-full">
      <div className="tactile-card luminous-sheen card-topline-emerald rounded-[22px] p-4 sm:p-5 space-y-4">
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            ENGINEERING PROFILE
          </span>
          <StatusPill tone="emerald" className="text-[10px]">
            <CheckCircle2 className="w-3 h-3" />
            <span>2 LIVE PRODUCTS</span>
          </StatusPill>
        </div>

        {/* Main Identity Panel */}
        <div className="rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] px-4 py-4 sm:px-5 sm:py-5 text-center space-y-1.5 shadow-xs">
          <div className="inline-flex items-center justify-center w-8 h-8 rounded-xl pill-emerald mx-auto mb-1">
            <Layers className="w-4 h-4" />
          </div>

          <h2 className="font-heading text-lg sm:text-[1.22rem] xl:text-[1.28rem] font-semibold tracking-[0.015em] uppercase text-foreground leading-tight">
            INDEPENDENT{" "}
            <span className="ink-emerald">PRODUCT BUILDER</span>
          </h2>

          <p className="text-xs sm:text-[13.5px] font-medium text-foreground/85 leading-snug">
            Conceptualized, Architected &amp; Deployed
          </p>

          <p className="font-mono text-[10px] sm:text-[10.5px] font-medium tracking-[0.02em] ink-emerald pt-0.5">
            End-to-End Product Ownership
          </p>
        </div>

        {/* Metrics Row */}
        <div className="rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] shadow-xs grid grid-cols-3 divide-x divide-[var(--surface-border)] py-3">
          {profileStats.map((stat) => (
            <div key={stat.label} className="px-1 sm:px-2 text-center min-w-0">
              <div className="font-sans text-lg sm:text-xl font-bold text-foreground tabular-nums leading-none">
                <AnimatedMetricValue value={stat.value} />
              </div>
              <div className="font-mono text-[8.5px] sm:text-[9.5px] font-semibold uppercase tracking-wider text-muted-foreground mt-1.5 leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Independently Built Products */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-0.5">
            <span className="font-mono text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.14em] text-foreground">
              INDEPENDENTLY BUILT PRODUCTS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {liveProducts.map((product) => (
              <a
                key={product.name}
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${product.name} live platform in a new tab`}
                className="group luminous-sheen rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] hover:bg-[var(--surface-hover)] hover:border-[var(--status-emerald-ink)]/60 hover:-translate-y-0.5 p-3.5 transition-all duration-200 shadow-xs flex flex-col justify-between gap-3 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-[15px] sm:text-base font-bold text-foreground group-hover:ink-emerald transition-colors truncate">
                      {product.name}
                    </span>
                    <span className="w-6 h-6 rounded-full border border-[var(--status-emerald-border)] bg-[var(--surface-card)] flex items-center justify-center shrink-0 group-hover:border-[var(--status-emerald-ink)]/60 transition-colors">
                      <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:ink-emerald transition-colors" />
                    </span>
                  </div>

                  <p className="font-sans text-[11px] font-medium text-muted-foreground leading-snug">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 pt-2 border-t border-[var(--surface-border)] font-mono text-[10px] ink-emerald font-semibold">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--status-emerald-ink)" }}
                  />
                  <span>{product.status}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
