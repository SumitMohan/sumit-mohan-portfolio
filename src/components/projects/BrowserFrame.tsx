import { useState } from "react";
import { Maximize2, ExternalLink, X, Image as ImageIcon } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface BrowserFrameProps {
  src: string;
  alt: string;
  urlLabel?: string;
  caption?: string;
  className?: string;
  enableLightbox?: boolean;
  priority?: boolean;
  surface?: "default" | "dark";
}

export const BrowserFrame = ({
  src,
  alt,
  urlLabel,
  caption,
  className,
  enableLightbox = true,
  priority = false,
  surface = "default",
}: BrowserFrameProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const isDark = surface === "dark";

  return (
    <>
      <figure
        className={cn(
          "group relative rounded-2xl border transition-all duration-300 overflow-hidden",
          isDark
            ? "border-[var(--case-hero-border)] ring-1 ring-inset ring-white/10 bg-[#0b1222]/95 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] hover:border-[var(--case-hero-accent)]/60"
            : "border-[var(--case-accent-border,var(--status-emerald-border))] ring-1 ring-inset ring-white/60 dark:ring-white/10 bg-[var(--surface-card)] shadow-[var(--shadow-card)] hover:border-[var(--case-accent-ink,var(--status-emerald-ink))]/60 hover:shadow-[var(--shadow-card-hover)]",
          className
        )}
      >
        {/* Browser Chrome Bar */}
        <div
          className={cn(
            "flex items-center justify-between gap-2 px-3.5 py-2.5 border-b",
            isDark
              ? "border-white/10 bg-[#10192d]/95"
              : "border-[var(--surface-border)] bg-[var(--surface-recessed)]"
          )}
        >
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>

          {urlLabel && (
            <div
              className={cn(
                "px-2.5 py-0.5 rounded-md border font-mono text-[10px] truncate max-w-[200px] sm:max-w-xs",
                isDark
                  ? "border-white/15 bg-[#070c17]/90 text-slate-300"
                  : "border-[var(--surface-border)] bg-[var(--surface-card)] text-muted-foreground"
              )}
            >
              {urlLabel}
            </div>
          )}

          {enableLightbox ? (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className={cn(
                "inline-flex items-center gap-1 text-[10.5px] font-mono font-semibold transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded px-1.5 py-0.5",
                isDark
                  ? "text-slate-300 hover:text-white"
                  : "text-muted-foreground hover:text-foreground"
              )}
              aria-label={`Inspect ${alt} full size`}
            >
              <Maximize2 className="w-3 h-3" />
              <span className="hidden sm:inline">Expand</span>
            </button>
          ) : (
            <div className="w-4" />
          )}
        </div>

        {/* Screenshot Container */}
        <div
          className={cn(
            "relative overflow-hidden bg-[#0b1021]",
            enableLightbox && "cursor-zoom-in"
          )}
          onClick={enableLightbox ? () => setLightboxOpen(true) : undefined}
        >
          <img
            key={src}
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-[1.015]"
          />
        </div>

        {caption && (
          <figcaption
            className={cn(
              "px-4 py-2.5 border-t text-xs leading-relaxed",
              isDark
                ? "border-white/10 bg-[#0d1527]/95 text-slate-300/90"
                : "border-[var(--surface-border)] bg-[var(--surface-card)] text-muted-foreground"
            )}
          >
            {caption}
          </figcaption>
        )}
      </figure>

      {enableLightbox && (
        <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
          <DialogContent className="w-[calc(100%-1.5rem)] max-w-5xl p-0 gap-0 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-card)] shadow-[var(--shadow-sheet)] overflow-hidden [&>button]:hidden">
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[var(--surface-border)] bg-[var(--surface-recessed)]">
              <div className="min-w-0">
                <DialogTitle className="text-sm font-bold text-foreground truncate">
                  {alt}
                </DialogTitle>
                <DialogDescription className="font-mono text-[11px] text-muted-foreground truncate">
                  {urlLabel || "Live product screenshot"}
                </DialogDescription>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="w-8 h-8 rounded-full border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-center text-muted-foreground hover:text-foreground shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#090d16] max-h-[78vh] overflow-auto">
              <img src={src} alt={alt} className="w-full h-auto block" />
            </div>
            {caption && (
              <div className="px-4 sm:px-5 py-3 border-t border-[var(--surface-border)] text-xs sm:text-sm text-muted-foreground flex items-center justify-between gap-3">
                <span>{caption}</span>
                {urlLabel && (
                  <span className="font-mono text-[11px] text-muted-foreground inline-flex items-center gap-1 shrink-0">
                    <ExternalLink className="w-3 h-3" />
                    {urlLabel}
                  </span>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

interface ScreenshotPlaceholderProps {
  title: string;
  neededAsset: string;
  description: string;
  className?: string;
}

export const ScreenshotPlaceholder = ({
  title,
  neededAsset,
  description,
  className,
}: ScreenshotPlaceholderProps) => {
  return (
    <div
      className={cn(
        "rounded-2xl border border-dashed border-[var(--surface-border-strong)] bg-[var(--surface-recessed)] p-5 sm:p-6 flex flex-col justify-between gap-3",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-center shrink-0">
          <ImageIcon className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className="min-w-0 space-y-1">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Screenshot Asset Placeholder
          </div>
          <h4 className="font-heading text-sm font-bold text-foreground">{title}</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
      <div className="rounded-xl border border-[var(--surface-border)] bg-[var(--surface-card)] px-3 py-2 font-mono text-[11px] text-muted-foreground truncate">
        Required asset: {neededAsset}
      </div>
    </div>
  );
};
