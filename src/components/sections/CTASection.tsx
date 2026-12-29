import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Linkedin,
  Mail,
  Github,
  ArrowUpRight,
  MessageCircle,
  Copy,
  Check,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import { StatusPill, TactileActionRow } from "@/components/ui/tactile-primitives";
import { QuickConnectSheet } from "@/components/ui/QuickConnectSheet";

const CTASection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const [copied, setCopied] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("sumitmohan91@gmail.com");
    setCopied(true);
    toast.success("Email copied to clipboard: sumitmohan91@gmail.com");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden bg-background transition-colors duration-300"
    >
      <div className="section-container relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto tactile-card rounded-3xl overflow-hidden shadow-[var(--shadow-sheet)]"
        >
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-4 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]/70">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              09 / Let&apos;s Connect
            </span>
            <StatusPill tone="emerald" pulse>
              Responds within 24h
            </StatusPill>
          </div>

          <div className="p-6 sm:p-9 md:p-11 space-y-8">
            {/* Editorial Headline & Primary Buttons */}
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight">
                Let&apos;s Build Intelligent{" "}
                <span className="ink-emerald">AI Systems Together</span>
              </h2>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Available for full-time GenAI and AI engineering opportunities, technical
                architecture consulting, and collaborative research initiatives.
              </p>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-3">
                <Button
                  size="lg"
                  className="btn-obsidian rounded-2xl h-11 px-6 text-sm font-semibold w-full sm:w-auto"
                  onClick={() => window.open("/Resume.pdf", "_blank", "noopener,noreferrer")}
                >
                  <FileText className="h-4 w-4" />
                  <span>View Resume</span>
                  <ArrowUpRight className="h-4 w-4 opacity-75" />
                </Button>

                <a
                  href="mailto:sumitmohan91@gmail.com"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-all border border-[var(--surface-border)] bg-[var(--surface-card)] hover:bg-[var(--surface-recessed)] text-foreground rounded-2xl px-6 h-11 w-full sm:w-auto shadow-xs"
                >
                  <Mail className="h-4 w-4 ink-emerald" />
                  <span>Send Direct Email</span>
                </a>

                <Button
                  type="button"
                  size="lg"
                  variant="secondary"
                  className="rounded-2xl h-11 px-5 text-sm font-semibold w-full sm:w-auto"
                  onClick={() => setSheetOpen(true)}
                >
                  <Share2 className="h-4 w-4 ink-emerald" />
                  <span>Share Sheet</span>
                </Button>
              </div>
            </div>

            {/* Tactile Action Channels Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
              <TactileActionRow
                icon={copied ? Check : Copy}
                label={copied ? "Email Copied" : "Copy Email Address"}
                sublabel="sumitmohan91@gmail.com"
                onClick={copyEmail}
                trailing={
                  copied ? (
                    <span className="text-xs font-mono font-bold ink-emerald">Copied</span>
                  ) : undefined
                }
              />

              <TactileActionRow
                icon={Linkedin}
                label="LinkedIn"
                sublabel="/in/sumit-mohan-ai-architect"
                href="https://www.linkedin.com/in/sumit-mohan-ai-architect"
                external
              />

              <TactileActionRow
                icon={Github}
                label="GitHub"
                sublabel="github.com/SumitMohan"
                href="https://github.com/SumitMohan"
                external
              />

              <TactileActionRow
                icon={MessageCircle}
                label="WhatsApp"
                sublabel="+91-99905-62197"
                href="https://wa.me/919990562197"
                external
              />
            </div>
          </div>
        </motion.div>
      </div>

      <QuickConnectSheet open={sheetOpen} onOpenChange={setSheetOpen} />
    </section>
  );
};

export default CTASection;
