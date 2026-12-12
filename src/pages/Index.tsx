import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import ArchitectureSection from "@/components/sections/ArchitectureSection";
import AboutSection from "@/components/sections/AboutSection";
import ExpertiseSection from "@/components/sections/ExpertiseSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import TechToolkitSection from "@/components/sections/AcademicLeadershipSection";
import PublicationsSection from "@/components/sections/PublicationsSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/sections/Footer";
import TrustSection from "@/components/sections/TrustSection";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";

const SectionDivider = () => (
  <div className="px-4 sm:px-6 lg:px-8">
    <div className="section-divider" />
  </div>
);

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Sumit Mohan | Principal GenAI &amp; AI Systems Architect</title>
        <meta
          name="description"
          content="Sumit Mohan - Principal GenAI & AI Systems Architect with 8+ years building production RAG pipelines, autonomous agents, and scalable AI platforms. Creator of Astromology.com and Code2Crack."
        />
        <meta
          name="keywords"
          content="Sumit Mohan, GenAI Engineer, Data Scientist, AI Systems Architect, Astromology, Code2Crack, RAG, LLMs, Machine Learning, Deep Learning, FastAPI"
        />
        <meta property="og:title" content="Sumit Mohan | Principal GenAI & AI Systems Architect" />
        <meta
          property="og:description"
          content="Building production-grade AI systems with RAG pipelines, LLMs, and scalable architecture. Creator of Astromology.com and Code2Crack."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sumitmohan.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sumit Mohan | Principal GenAI & AI Systems Architect" />
        <meta
          name="twitter:description"
          content="Building production-grade AI systems with RAG pipelines, LLMs, and scalable architecture."
        />
        <link rel="canonical" href="https://sumitmohan.com" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <ScrollProgress />
        <BackToTop />
        <Header />
        <main id="main-content">
          <HeroSection />
          <TrustSection />
          <SectionDivider />
          <ArchitectureSection />
          <SectionDivider />
          <AboutSection />
          <SectionDivider />
          <ExpertiseSection />
          <SectionDivider />
          <ProjectsSection />
          <SectionDivider />
          <ExperienceSection />
          <SectionDivider />
          <TechToolkitSection />
          <SectionDivider />
          <PublicationsSection />
          <SectionDivider />
          <AchievementsSection />
          <SectionDivider />
          <TestimonialsSection />
          <SectionDivider />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
