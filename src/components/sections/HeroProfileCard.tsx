import { useState } from "react";
import {
  Check,
  CheckCircle2,
  ExternalLink,
  Layers,
  Share2,
  UserRoundCheck,
} from "lucide-react";
import { toast } from "sonner";
import {
  AnimatedMetricValue,
  StatusPill,
} from "@/components/ui/tactile-primitives";

interface LiveProductItem {
  name: string;
  techIdentity: string;
  status: string;
  metric: string;
  url: string;
}

const liveProducts: LiveProductItem[] = [
  {
    name: "Astromology.com",
    techIdentity: "SWISS EPHEMERIS · KUNDLI ENGINE · AI",
    status: "LIVE PRODUCTION",
    metric: "33+ Tools",
    url: "https://astromology.com/",
  },
  {
    name: "Code2Crack.com",
    techIdentity: "JUDGE0 · ARIA · RAG · SAAS",
    status: "LIVE PRODUCTION",
    metric: "5,000+ Problems",
    url: "https://code2crack.com/",
  },
];

const profileStats = [
  { value: "8+", label: "YEARS EXPERIENCE" },
  { value: "6", label: "RESEARCH PAPERS" },
  { value: "2", label: "LIVE PRODUCTS" },
];

export const HeroProfileCard = () => {
  const [linkCopied, setLinkCopied] = useState(false);

  const handleShareProfile = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://sumitmohan.com";
    const sharePayload = {
      title: "Sumit Mohan | GenAI Engineer, Researcher & Independent Product Builder",
      text: "Explore Sumit Mohan's AI engineering portfolio featuring Code2Crack and Astromology.",
      url: shareUrl,
    };

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share(sharePayload);
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      toast.success(`Portfolio link copied: ${shareUrl}`);
      setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setLinkCopied(true);
      toast.success(`Portfolio link copied: ${shareUrl}`);
      setTimeout(() => setLinkCopied(false), 2200);
    }
  };

  return (
    <div className="premium-bezel">
      <div className="tactile-card luminous-sheen card-topline-emerald rounded-[22px] p-4 sm:p-5 space-y-4">
        {/* Section A: Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Engineering Profile
          </span>
          <StatusPill tone="emerald">
            <CheckCircle2 className="w-3 h-3" />
            <span>2 Live Products</span>
          </StatusPill>
        </div>

        {/* Section B: Main Ownership Statement */}
        <div className="rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] px-4 py-5 sm:px-5 sm:py-5 text-center space-y-2 shadow-xs">
          <div className="inline-flex items-center justify-center w-8 h-8 rounded-xl pill-emerald mx-auto mb-0.5">
            <Layers className="w-4 h-4" />
          </div>

          <h2 className="font-heading text-lg sm:text-[1.22rem] xl:text-[1.3rem] font-semibold tracking-[0.015em] uppercase text-foreground leading-tight">
            Independent{" "}
            <span className="ink-emerald">Product Builder</span>
          </h2>

          <p className="text-[12.5px] sm:text-[13.5px] font-medium text-foreground/85 leading-snug">
            Conceptualized, Architected, Engineered &amp; Deployed
          </p>

          <p className="font-mono text-[10px] sm:text-[10.5px] font-medium tracking-[0.02em] ink-emerald pt-0.5">
            End-to-End Ownership · From Idea to Production
          </p>
        </div>

        {/* Badge & Share Profile Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[var(--surface-border)]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full pill-gold text-[10px] sm:text-[10.5px] font-mono font-semibold tracking-wide min-w-0">
            <UserRoundCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate uppercase">Independent Product Builder</span>
          </span>

          <button
            type="button"
            onClick={handleShareProfile}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full pill-stone border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 text-[11px] font-mono font-semibold hover:border-[var(--status-emerald-ink)]/60 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring shrink-0"
            aria-label="Share portfolio link"
          >
            {linkCopied ? (
              <>
                <Check className="w-3 h-3 ink-emerald" />
                <span className="ink-emerald">Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3 h-3" />
                <span>Share Profile</span>
              </>
            )}
          </button>
        </div>

        {/* Section C: Professional Statistics */}
        <div className="rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] shadow-xs grid grid-cols-3 divide-x divide-[var(--surface-border)] py-3">
          {profileStats.map((stat) => (
            <div key={stat.label} className="px-1.5 sm:px-2 text-center min-w-0">
              <div className="font-sans text-lg sm:text-xl font-bold text-foreground tabular-nums leading-none">
                <AnimatedMetricValue value={stat.value} />
              </div>
              <div className="font-mono text-[9px] sm:text-[9.5px] font-semibold uppercase tracking-wider text-muted-foreground mt-1.5 leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Independently Built Products Section */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-0.5">
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-foreground">
              Independently Built Products
            </span>
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">
              2 Live Platforms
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
                className="group luminous-sheen rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/50 dark:ring-white/5 bg-[var(--surface-canvas)] hover:bg-[var(--surface-hover)] hover:border-[var(--status-emerald-ink)]/60 hover:-translate-y-0.5 p-3 transition-all duration-200 shadow-xs flex flex-col justify-between gap-3 min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-[15px] sm:text-base font-bold text-foreground group-hover:ink-emerald transition-colors truncate">
                      {product.name}
                    </span>
                    <span className="w-6 h-6 rounded-full border border-[var(--status-emerald-border)] bg-[var(--surface-card)] flex items-center justify-center shrink-0 group-hover:border-[var(--status-emerald-ink)]/60 transition-colors">
                      <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:ink-emerald transition-colors" />
                    </span>
                  </div>

                  <p className="font-sans text-[10.5px] font-medium tracking-[0.03em] text-muted-foreground leading-relaxed">
                    {product.techIdentity}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--surface-border)] font-sans text-[10px] sm:text-[10px] xl:text-[10.5px] tracking-[-0.01em] whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5 ink-emerald font-semibold shrink-0 whitespace-nowrap">
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: "var(--status-emerald-ink)" }}
                    />
                    {product.status}
                  </span>
                  <span className="text-muted-foreground font-semibold tabular-nums shrink-0 whitespace-nowrap">
                    {product.metric}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
