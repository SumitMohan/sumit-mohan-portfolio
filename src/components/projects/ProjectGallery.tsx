import { useMemo, useState } from "react";
import { Images } from "lucide-react";
import { BrowserFrame, ScreenshotPlaceholder } from "@/components/projects/BrowserFrame";
import { SegmentedTabs } from "@/components/ui/tactile-primitives";
import type { CaseStudyData } from "@/data/projects/types";

interface ProjectGalleryProps {
  project: CaseStudyData;
}

export const ProjectGallery = ({ project }: ProjectGalleryProps) => {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(project.gallery.map((g) => g.category)));
    return [
      { id: "all", label: "All Views", count: project.gallery.length },
      ...unique.map((cat) => ({ id: cat, label: cat })),
    ];
  }, [project.gallery]);

  const [activeCategory, setActiveCategory] = useState("all");

  const visibleItems =
    activeCategory === "all"
      ? project.gallery
      : project.gallery.filter((item) => item.category === activeCategory);

  return (
    <section id="case-gallery" className="pb-14 sm:pb-20 bg-background">
      <div className="section-container space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <Images className="w-3.5 h-3.5 case-accent-text" />
              <span>Real Product Screenshots</span>
            </div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
              Interactive Visual Tour ({project.gallery.filter((g) => g.src).length} Captured · {project.gallery.length} Total Views)
            </h3>
          </div>

          <SegmentedTabs
            items={categories}
            activeId={activeCategory}
            onChange={setActiveCategory}
            layoutId={`${project.id}-gallery-tab`}
            tone="gold"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {visibleItems.map((item) => (
            <div key={item.id} className="min-w-0 flex flex-col">
              {item.src ? (
                <BrowserFrame
                  src={item.src}
                  alt={item.alt}
                  urlLabel={`${project.domainDisplay} · ${item.category}`}
                  caption={`${item.title} - ${item.caption}`}
                />
              ) : item.placeholder ? (
                <ScreenshotPlaceholder
                  title={item.placeholder.title}
                  neededAsset={item.placeholder.neededAsset}
                  description={item.placeholder.description}
                  className="h-full"
                />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
