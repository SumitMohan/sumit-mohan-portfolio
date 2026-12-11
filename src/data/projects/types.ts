export type ProjectThemeVariant = "code2crack" | "astromology";

export interface FlowStepNode {
  label: string;
  detail: string;
}

export interface CapabilityFlowDiagram {
  title: string;
  subtitle?: string;
  nodes: FlowStepNode[];
}

export interface ProductScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCapability {
  number: string;
  title: string;
  summary: string;
  highlights: string[];
  technicalDifferentiator?: string;
  emphasis?: boolean;
  screenshot?: ProductScreenshot;
  placeholderNote?: string;
  flowDiagram?: CapabilityFlowDiagram;
}

export interface ArchitectureLayer {
  layerNumber: string;
  name: string;
  role: string;
  modules: string[];
}

export interface ArchitectureWorkflow {
  id: string;
  title: string;
  badge: string;
  description: string;
  steps: {
    step: string;
    component: string;
    detail: string;
  }[];
}

export interface TechGroup {
  category: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface EngineeringChallenge {
  title: string;
  problem: string;
  approach: string;
  implementation: string;
  outcome: string;
}

export interface InfrastructureNode {
  layer: string;
  provider: string;
  scope: string;
  responsibility: string;
  iconKey: "cloud" | "cdn" | "db" | "ai" | "compute" | "vector";
}

export interface VerifiedMetric {
  value: string;
  label: string;
  context: string;
  source: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  src?: string;
  alt: string;
  placeholder?: {
    title: string;
    neededAsset: string;
    description: string;
  };
}

export interface CaseStudyData {
  id: ProjectThemeVariant;
  slug: string;
  route: string;
  name: string;
  liveUrl: string;
  domainDisplay: string;
  category: string;
  themeVariant: ProjectThemeVariant;
  seo: {
    title: string;
    description: string;
    canonicalUrl: string;
  };
  hero: {
    statusBadge: string;
    ownershipBadge: string;
    roleLabel: string;
    headline: string;
    subheadline: string;
    overview: string;
    screenshot: ProductScreenshot;
    highlights: string[];
  };
  ownership: {
    badge: string;
    statement: string;
    role: string;
    ownershipModel: string;
    responsibilities: string[];
  };
  overview: {
    problemStatement: string;
    vision: string;
    solution: string;
    disclaimers?: string[];
  };
  capabilities: ProjectCapability[];
  architecture: {
    conceptualNote: string;
    layers: ArchitectureLayer[];
    workflows: ArchitectureWorkflow[];
  };
  techStack: TechGroup[];
  challenges: EngineeringChallenge[];
  infrastructure: {
    summary: string;
    deploymentModel: string;
    layers: InfrastructureNode[];
  };
  results: {
    verifiedMetrics: VerifiedMetric[];
    productionCapabilities: string[];
    verificationNote: string;
  };
  gallery: GalleryItem[];
  homepageCard: {
    title: string;
    description: string;
    ownershipStrip: string;
    highlightBadges: string[];
    quickMetrics: { label: string; value: string }[];
    coverImage: string;
    coverAlt: string;
  };
  siblingProject: {
    name: string;
    route: string;
    tagline: string;
  };
}
