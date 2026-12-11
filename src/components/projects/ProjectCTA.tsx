import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, Mail, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuickConnectSheet } from "@/components/ui/QuickConnectSheet";
import type { CaseStudyData } from "@/data/projects/types";

interface ProjectCTAProps {
  project: CaseStudyData;
}

export const ProjectCTA = ({ project }: ProjectCTAProps) => {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <section className="section-padding bg-background">
      <div className="section-container">
        <div className="tactile-card rounded-3xl overflow-hidden shadow-[var(--shadow-sheet)]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-8 py-4 border-b border-[var(--surface-border)] bg-[var(--surface-canvas)]">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              09 / Next Steps
            </span>
            <span className="font-mono text-xs font-semibold case-accent-text">
              {project.domainDisplay}
            </span>
          </div>

          <div className="p-6 sm:p-10 text-center max-w-3xl mx-auto space-y-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground leading-tight">
              Explore {project.name} Live or Review the Architecture Together
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              &ldquo;I don&apos;t just build AI-powered applications. I independently
              architect, engineer, deploy and operate complete intelligent products in
              production.&rdquo;
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
              <Button
                asChild
                size="lg"
                className="btn-obsidian rounded-2xl h-11 px-6 text-sm font-semibold w-full sm:w-auto"
              >
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                  <span>Visit Live Platform</span>
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-2xl h-11 px-5 text-sm font-semibold w-full sm:w-auto"
              >
                <Link to={project.siblingProject.route}>
                  <span>Read {project.siblingProject.name} Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="secondary"
                className="rounded-2xl h-11 px-5 text-sm font-semibold w-full sm:w-auto"
              >
                <Link to="/#projects">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to Projects</span>
                </Link>
              </Button>

              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() => setSheetOpen(true)}
                className="rounded-2xl h-11 px-5 text-sm font-semibold w-full sm:w-auto"
              >
                <Mail className="w-4 h-4 case-accent-text" />
                <span>Contact Me</span>
                <Share2 className="w-3.5 h-3.5 opacity-60" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <QuickConnectSheet open={sheetOpen} onOpenChange={setSheetOpen} />
    </section>
  );
};
