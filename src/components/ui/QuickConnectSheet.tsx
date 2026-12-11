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
  Trophy,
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
      "Sumit Mohan - Principal GenAI & AI Systems Architect",
      "7+ Yrs Experience | PhD Candidate (ML) | Creator of Astromology.com & Code2Crack.com",
      "Email: sumitmohan91@gmail.com",
      "Portfolio: https://sumitmohan.com",
      "LinkedIn: https://www.linkedin.com/in/sumit-mohan-dsa-expert/",
      "GitHub: https://github.com/SumitMohan",
    ].join("\n");
    await navigator.clipboard.writeText(summary);
    setCopiedSummary(true);
    toast.success("Portfolio profile summary copied to clipboard");
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-md p-0 gap-0 rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] shadow-[var(--shadow-sheet)] overflow-hidden [&>button]:hidden">
        {/* Top sheet drag indicator */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-[var(--surface-border-strong)]" />
        </div>

        {/* Sheet Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 pt-2 pb-4 border-b border-[var(--surface-border)]">
          <div>
            <DialogTitle className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Connect &amp; Share Profile
            </DialogTitle>
            <DialogDescription className="sr-only">
              Quick actions to download resume, copy contact information, or connect with Sumit Mohan.
            </DialogDescription>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="w-8 h-8 rounded-full tactile-inset flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close connect sheet"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sheet Body */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* Hero Metric Summary Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-baseline gap-2">
              <span className="font-sans text-3xl sm:text-[2rem] font-bold ink-emerald tabular-nums tracking-tight">
                7+ Yrs
              </span>
              <span className="text-xs font-mono text-muted-foreground">
                AI architecture
              </span>
            </div>
            <StatusPill tone="emerald" pulse>
              <Trophy className="w-3 h-3" />
              Available Now
            </StatusPill>
          </div>

          {/* Action Stack */}
          <div className="space-y-2.5">
            <TactileActionRow
              icon={FileText}
              label="Download Resume (PDF)"
              sublabel="Updated CV & System Architecture Summary"
              href="/Resume.pdf"
              external
            />

            <TactileActionRow
              icon={copiedSummary ? Check : Share2}
              label={copiedSummary ? "Profile Summary Copied" : "Copy Profile Summary"}
              sublabel="Shareable text card for recruiters & teams"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <TactileActionRow
                icon={Linkedin}
                label="LinkedIn"
                href="https://www.linkedin.com/in/sumit-mohan-dsa-expert/"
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
