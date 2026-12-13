export type TestimonialCategory =
  | "Academic & Training Leadership"
  | "Technical & Engineering Expertise"
  | "Mentorship & Learner Impact"
  | "Product & Industry Collaboration";

export interface TestimonialRecord {
  id: string;
  reviewerName: string;
  designation: string;
  organization?: string;
  testimonial: string;
  category: TestimonialCategory;
  profileImage?: string;
  initials?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  rating?: number;
  anonymous?: boolean;
  isDraft?: boolean;
  verified: boolean;
  published: boolean;
}

/**
 * Recommendation records.
 * The 8 entries below are proposed drafts prepared for real reviewers to validate
 * (marked `isDraft: true`, `verified: false`, `published: true` for carousel preview).
 * Replace `reviewerName`, `designation`, `organization`, `sourceUrl`, and set
 * `isDraft: false, verified: true` once each reviewer approves their quote.
 */
export const testimonials: TestimonialRecord[] = [
  {
    id: "draft-academic-1",
    reviewerName: "Faculty Colleague",
    designation: "Academic & Training Leadership Draft",
    testimonial:
      "Sumit brings a strong combination of technical knowledge and academic leadership. His ability to structure technical training programs, guide trainers and introduce industry-relevant technologies makes him a valuable contributor to academic development.",
    category: "Academic & Training Leadership",
    initials: "FC",
    isDraft: true,
    verified: false,
    published: true,
  },
  {
    id: "draft-academic-2",
    reviewerName: "Academic Colleague",
    designation: "Curriculum & Operations Draft",
    testimonial:
      "Working with Sumit has been a positive experience. He understands academic operations, curriculum planning and the importance of preparing learners with practical skills that match industry expectations.",
    category: "Academic & Training Leadership",
    initials: "AC",
    isDraft: true,
    verified: false,
    published: true,
  },
  {
    id: "draft-technical-3",
    reviewerName: "Technical Peer",
    designation: "GenAI & RAG Systems Draft",
    testimonial:
      "Sumit has a practical understanding of modern AI technologies, particularly Generative AI, LLMs and RAG. What stands out is his ability to move beyond theoretical concepts and implement working applications.",
    category: "Technical & Engineering Expertise",
    initials: "TP",
    isDraft: true,
    verified: false,
    published: true,
  },
  {
    id: "draft-technical-4",
    reviewerName: "Engineering Collaborator",
    designation: "Architecture & Execution Draft",
    testimonial:
      "His approach to software development combines architecture, backend engineering and practical problem-solving. His independent product development work demonstrates strong technical ownership and execution.",
    category: "Technical & Engineering Expertise",
    initials: "EC",
    isDraft: true,
    verified: false,
    published: true,
  },
  {
    id: "draft-learner-5",
    reviewerName: "Former Learner",
    designation: "Technical Mentorship Draft",
    testimonial:
      "Sumit explains complex programming and technical concepts through practical examples. His mentoring helped me improve my problem-solving approach and become more confident in implementing solutions independently.",
    category: "Mentorship & Learner Impact",
    initials: "FL",
    isDraft: true,
    verified: false,
    published: true,
  },
  {
    id: "draft-learner-6",
    reviewerName: "Former Learner",
    designation: "Hands-On Learning Draft",
    testimonial:
      "His focus on hands-on learning and project implementation made technical sessions more engaging. He encourages learners to understand concepts deeply rather than simply memorize solutions.",
    category: "Mentorship & Learner Impact",
    initials: "FL",
    isDraft: true,
    verified: false,
    published: true,
  },
  {
    id: "draft-product-7",
    reviewerName: "Product Collaborator",
    designation: "End-to-End Product Draft",
    testimonial:
      "Sumit has a strong product-building mindset. His work demonstrates the ability to take an idea from initial architecture through development, technology integration and deployment.",
    category: "Product & Industry Collaboration",
    initials: "PC",
    isDraft: true,
    verified: false,
    published: true,
  },
  {
    id: "draft-product-8",
    reviewerName: "Code2Crack Collaborator",
    designation: "EdTech Platform Review Draft",
    testimonial:
      "Code2Crack demonstrates Sumit's ability to combine software engineering with practical educational requirements. His focus on interactive learning, coding practice and AI-assisted features reflects a clear understanding of technology-driven learning.",
    category: "Product & Industry Collaboration",
    initials: "CC",
    isDraft: true,
    verified: false,
    published: true,
  },
];

export const publishedTestimonials = testimonials.filter((item) => item.published);
