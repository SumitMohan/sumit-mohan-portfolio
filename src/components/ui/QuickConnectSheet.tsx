import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  FileText,
  Mail,
  Copy,
  Check,
  Linkedin,
  Github,
  MessageCircle,
  Share2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { StatusPill, TactileActionRow } from "@/components/ui/tactile-primitives";

interface QuickConnectSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const QuickConnectSheet = ({ open, onOpenChange }: QuickConnectSheetProps) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText("sumitmohan91@gmail.com");
    setCopiedEmail(true);
    toast.success("Email copied: sumitmohan91@gmail.com");
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopySummary = async () => {
    const summary = [
      "Sumit Mohan - Technology & Training Leader | GenAI Engineer | AI Systems Architect",
      "8+ Yrs Experience | Ph.D. in Machine Learning | Founder of Code2Crack & Astromology",
      "Email: sumitmohan91@gmail.com",
      "Portfolio: https://sumitmohan.com",
      "LinkedIn: https://www.linkedin.com/in/sumit-mohan-ai-architect",
      "GitHub: https://github.com/SumitMohan",
    ].join("\n");
    await navigator.clipboard.writeText(summary);
    setCopiedSummary(true);
    toast.success("Portfolio profile summary copied to clipboard");
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-1.5rem)] max-w-md max-h-[90dvh] flex flex-col p-0 gap-0 rounded-3xl border border-[var(--status-emerald-border)] bg-[var(--surface-card)] shadow-[var(--shadow-sheet)] overflow-hidden [&>button]:hidden">
        {/* Top sheet drag indicator */}
        <div className="flex justify-center pt-3 pb-1 shrink-0">
          <div className="w-10 h-1 rounded-full bg-[var(--surface-border-strong)]" />
        </div>

        {/* Sheet Header */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 pt-2 pb-3.5 border-b border-[var(--surface-border)] shrink-0">
          <div className="min-w-0">
            <DialogTitle className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground truncate">
              Connect &amp; Share Profile
            </DialogTitle>
            <DialogDescription className="sr-only">
              Quick actions to download resume, copy contact information, or connect with Sumit Mohan.
            </DialogDescription>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="w-8 h-8 rounded-full tactile-inset flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close connect sheet"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Sheet Body */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto">
          {/* Compact Profile Identity Card */}
          <div className="rounded-2xl border border-[var(--status-emerald-border)] bg-[var(--surface-canvas)] px-4 py-3.5 flex flex-wrap items-center justify-between gap-2.5">
            <div className="min-w-0">
              <div className="font-heading text-lg font-bold text-foreground leading-tight">
                Sumit Mohan
              </div>
              <div className="text-[11px] font-mono text-muted-foreground mt-0.5">
                8+ Yrs · GenAI &amp; AI Architecture
              </div>
            </div>
            <StatusPill tone="emerald" pulse className="text-[10px]">
              Available Now
            </StatusPill>
          </div>

          {/* Action Stack */}
          <div className="space-y-2.5">
            <TactileActionRow
              icon={FileText}
              label="Download Resume (PDF)"
              sublabel="Updated CV & Architecture Summary"
              href="/Resume.pdf"
              external
            />

            <TactileActionRow
              icon={copiedSummary ? Check : Share2}
              label={copiedSummary ? "Profile Summary Copied" : "Copy Profile Summary"}
              sublabel="Quick summary for recruiters"
              onClick={handleCopySummary}
              trailing={
                copiedSummary ? (
                  <span className="text-xs font-mono font-semibold ink-emerald">Copied</span>
                ) : undefined
              }
            />

            <TactileActionRow
              icon={copiedEmail ? Check : Copy}
              label={copiedEmail ? "Email Copied" : "Copy Email Address"}
              sublabel="sumitmohan91@gmail.com"
              onClick={handleCopyEmail}
              trailing={
                copiedEmail ? (
                  <span className="text-xs font-mono font-semibold ink-emerald">Copied</span>
                ) : undefined
              }
            />

            <TactileActionRow
              icon={Mail}
              label="Send Direct Email"
              sublabel="Replies within 24 hours"
              href="mailto:sumitmohan91@gmail.com"
            />

            <div className="grid grid-cols-2 gap-2.5 pt-0.5">
              <TactileActionRow
                icon={Linkedin}
                label="LinkedIn"
                href="https://www.linkedin.com/in/sumit-mohan-ai-architect"
                external
              />
              <TactileActionRow
                icon={Github}
                label="GitHub"
                href="https://github.com/SumitMohan"
                external
              />
            </div>

            <TactileActionRow
              icon={MessageCircle}
              label="Message on WhatsApp"
              sublabel="+91-99905-62197"
              href="https://wa.me/919990562197"
              external
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
