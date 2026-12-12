import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/Header";
import Footer from "@/components/sections/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectOverview } from "@/components/projects/ProjectOverview";
import { FeatureShowcase } from "@/components/projects/FeatureShowcase";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { TechStack } from "@/components/projects/TechStack";
import { EngineeringChallenges } from "@/components/projects/EngineeringChallenges";
import { InfrastructureSection } from "@/components/projects/InfrastructureSection";
import { ProjectMetrics } from "@/components/projects/ProjectMetrics";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectCTA } from "@/components/projects/ProjectCTA";
import type { CaseStudyData } from "@/data/projects/types";

interface CaseStudyPageProps {
  project: CaseStudyData;
}

const SectionDivider = () => (
  <div className="px-4 sm:px-6 lg:px-8">
    <div className="section-divider" />
  </div>
);

export const CaseStudyPage = ({ project }: CaseStudyPageProps) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project.route]);

  const rawOgSrc = project.hero.screenshot.src;
  const ogImageUrl = rawOgSrc.startsWith("http")
    ? rawOgSrc
    : `https://sumitmohan.com${rawOgSrc.startsWith("/") ? "" : "/"}${rawOgSrc}`;

  const themeClass =
    project.themeVariant === "code2crack" ? "theme-code2crack" : "theme-astromology";

  return (
    <>
      <Helmet>
        <title>{project.seo.title}</title>
        <meta name="description" content={project.seo.description} />
        <meta property="og:title" content={project.seo.title} />
        <meta property="og:description" content={project.seo.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={project.seo.canonicalUrl} />
        <meta property="og:image" content={ogImageUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={project.seo.title} />
        <meta name="twitter:description" content={project.seo.description} />
        <meta name="twitter:image" content={ogImageUrl} />
        <link rel="canonical" href={project.seo.canonicalUrl} />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <ScrollProgress />
        <BackToTop />
        <Header />

        <main id="main-content" key={project.id} className={themeClass}>
          <ProjectHero project={project} />
          <ProjectOverview project={project} />
          <SectionDivider />
          <FeatureShowcase project={project} />
          <SectionDivider />
          <ArchitectureDiagram project={project} />
          <SectionDivider />
          <TechStack project={project} />
          <SectionDivider />
          <EngineeringChallenges project={project} />
          <SectionDivider />
          <InfrastructureSection project={project} />
          <SectionDivider />
          <ProjectMetrics project={project} />
          <SectionDivider />
          <ProjectGallery project={project} />
          <SectionDivider />
          <ProjectCTA project={project} />
        </main>

        <Footer />
      </div>
    </>
  );
};
