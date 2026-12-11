import type { CaseStudyData } from "./types";

import overviewImg from "@/assets/case-studies/astromology/astro-overview.png";
import showcaseImg from "@/assets/case-studies/astromology/astro-showcase.png";
import kundliImg from "@/assets/case-studies/astromology/astro-kundli.png";
import numerologyImg from "@/assets/case-studies/astromology/astro-numerology.png";
import palmistryImg from "@/assets/case-studies/astromology/astro-palmistry.png";
import vaastuImg from "@/assets/case-studies/astromology/astro-vaastu.png";
import vaastu16Img from "@/assets/case-studies/astromology/astro-vaastu-16.png";
import reportsImg from "@/assets/case-studies/astromology/astro-reports.png";
import toolsImg from "@/assets/case-studies/astromology/astro-tools.png";
import taraImg from "@/assets/case-studies/astromology/astro-tara.png";

export const astromologyCaseStudy: CaseStudyData = {
  id: "astromology",
  slug: "astromology",
  route: "/projects/astromology",
  name: "Astromology",
  liveUrl: "https://astromology.com/",
  domainDisplay: "astromology.com",
  category: "AI-Powered Astrology & Computational Intelligence Platform",
  themeVariant: "astromology",
  seo: {
    title: "Astromology - AI & Computational Astrology Platform | Sumit Mohan",
    description:
      "Explore Astromology, an independently engineered computational astrology platform integrating Swiss Ephemeris, Kundli calculations, numerology, AI-assisted palmistry and automated personalized reporting.",
    canonicalUrl: "https://sumitmohan.com/projects/astromology",
  },
  hero: {
    statusBadge: "Live Production Platform",
    ownershipBadge: "100% Independent End-to-End Development",
    roleLabel: "Founder | Product Architect | Full-Stack & AI Engineer",
    headline:
      "Building a Computational Intelligence Platform for Personalized Astrology.",
    subheadline:
      "AI-Powered Astrology & Computational Intelligence Platform",
    overview:
      "An independently engineered digital astrology ecosystem combining astronomical calculations via Swiss Ephemeris, traditional Vedic principles, Chaldean & Pythagorean numerology, computer-vision palmistry, spatial Vaastu, multi-domain hybrid RAG, and automated PDF reporting.",
    screenshot: {
      src: overviewImg,
      alt: "Astromology main platform interface featuring Vedic Kundli diamond chart and Tara AI widget",
      caption:
        "Live Astromology platform combining deterministic North Indian Kundli previews, multi-tradition navigation, and the Tara AI guide.",
    },
    highlights: [
      "Swiss Ephemeris",
      "Computational Astrology",
      "AI Integration",
      "Numerology",
      "Automated Reporting",
      "Oracle Cloud",
    ],
  },
  ownership: {
    badge: "Independently Conceptualized, Architected, Engineered and Deployed",
    statement:
      "Astromology was conceptualized, engineered, deployed, and is maintained 100% independently by me - spanning astronomical calculation infrastructure on Oracle Cloud, multi-domain hybrid pgvector RAG pipelines, MediaPipe computer vision workflows, automated PDF reporting, and full-stack product delivery.",
    role: "Founder | Product Architect | Full-Stack & AI Engineer",
    ownershipModel: "100% Independent End-to-End Ownership",
    responsibilities: [
      "Product ideation, domain modeling, and unified multi-discipline ecosystem architecture",
      "Dedicated Kundli computational infrastructure integration with Swiss Ephemeris on Oracle Cloud",
      "Custom deterministic numerology (Chaldean, Pythagorean, Lo Shu) and 16-zone Vaastu calculation engines",
      "Multi-domain Hybrid RAG pipeline design using 1536-dim OpenAI embeddings, pgvector, tsvector, query decomposition, and reranking",
      "MediaPipe 21-landmark palm biometrics and Gemini Vision integration for Hast Rekha analysis",
      "Automated personalized PDF report catalog and print-ready dossier pipelines (html2pdf.js + email/WhatsApp delivery)",
      "Frontend engineering with React 18, TypeScript, Tailwind CSS, Leaflet maps, and bilingual EN/HI i18next",
      "Supabase PostgreSQL database architecture, RPC tuning, edge request verification, and Razorpay checkout",
      "RAGAS & golden evaluation scripting, retrieval observability, and ongoing live operations",
    ],
  },
  overview: {
    problemStatement:
      "Digital astrology platforms frequently suffer from two engineering flaws: opaque or inconsistent planetary calculations disconnected from classical ephemerides, and ungrounded LLM chatbots that hallucinate placements, dashas, or remedies instead of referencing computed chart state.",
    vision:
      "Engineer a rigorous computational intelligence platform where deterministic astronomical and mathematical engines run first, and multi-domain RAG plus AI synthesis operate strictly grounded on verified user inputs and classical source texts.",
    solution:
      "Built a multi-tier platform coupling a dedicated Swiss Ephemeris Kundli calculation service on Oracle Cloud, TypeScript numerology and Vaastu engines, MediaPipe hand-landmark vision, and a 5-domain pgvector Hybrid RAG assistant (Tara) with automated PDF report synthesis.",
    disclaimers: [
      "Astronomical calculations use Swiss Ephemeris for reproducible planetary longitudes, houses, and dashas; interpretive readings reflect traditional Vedic Jyotish, numerology, Vaastu, and palmistry frameworks rather than guaranteed scientific or medical predictions.",
    ],
  },
  capabilities: [
    {
      number: "01",
      title: "Advanced Vedic Astrology and Kundli Engine",
      summary:
        "Deterministic astronomical birth-chart generation orchestrated between Supabase Edge Functions and a dedicated Swiss Ephemeris calculation service on Oracle Cloud.",
      emphasis: true,
      highlights: [
        "Automated birth-chart (Janam Kundli) generation using Nirayana Lahiri sidereal ephemeris calculations",
        "Planetary longitudes, Bhava/house cusps, Nakshatra padas, and 6-fold Shadbala strength computations",
        "Divisional charts (Shodashvarga D1 - D60 including Navamsa D9 and Dasamsa D10) and Jaimini Karakas",
        "Vimshottari Mahadasha / Antardasha timelines, Gochar planetary transits, Sade Sati, Yogas, Doshas, and Ashtakoota matchmaking",
        "Dedicated Oracle Cloud Kundli service fronted by kundli-proxy with daily plan quotas and latency logging",
      ],
      technicalDifferentiator:
        "Swiss Ephemeris provides reproducible astronomical positions computed on Oracle Cloud infrastructure, separating deterministic celestial math from downstream interpretive synthesis.",
      screenshot: {
        src: kundliImg,
        alt: "Astromology Vedic Janam Kundli Planetary Patrika interface",
        caption:
          "Vedic Janam Kundli workbench displaying Nirayana Lahiri ephemeris precision, D1-D60 divisional views, Shadbala, and Vimshottari timelines.",
      },
      flowDiagram: {
        title: "Oracle Cloud Kundli Computation Pipeline",
        subtitle: "Deterministic birth-chart verification and telemetry workflow",
        nodes: [
          { label: "Birth Metadata", detail: "Date, time, latitude, longitude & timezone" },
          { label: "kundli-proxy Edge", detail: "JWT auth, quota check & request verification" },
          { label: "Oracle Cloud Service", detail: "Dedicated Kundli API endpoint" },
          { label: "Swiss Ephemeris", detail: "Reproducible Lahiri planetary & house math" },
          { label: "Chart & Dasha Payload", detail: "D1-D60 positions, Nakshatras & Yogic flags" },
          { label: "Frontend & Tara Context", detail: "Interactive Kundli UI & grounded chartPrefix" },
        ],
      },
    },
    {
      number: "02",
      title: "Comprehensive Numerology Engine",
      summary:
        "Deterministic backend and client calculation modules executing classical Chaldean, Pythagorean, and Lo Shu mathematical systems across 24 interactive tools.",
      highlights: [
        "Chaldean name vibration analysis and real-time Name Correction playground",
        "Mulank (Driver / Birth Number) and Bhagyank (Conductor / Destiny Number) profiling",
        "Lo Shu Grid mapping, missing-number diagnostics, and Personal Year / lucky date cycles",
        "Specialized calculators for Mobile Number, House Number, Vehicle Number, and Business/Corporate naming",
      ],
      screenshot: {
        src: numerologyImg,
        alt: "Astromology Numerology Dashboard showing 24 Cosmic Tools and Chaldean/Vedic systems",
        caption:
          "Numerology Dashboard uniting 24 calculation engines across Chaldean roots, Vedic Mulank, Bhagyank, and Lo Shu grids.",
      },
    },
    {
      number: "03",
      title: "AI-Assisted Palmistry Analysis (Hast Rekha)",
      summary:
        "Hybrid computer-vision and traditional Hasta Samudrika Shastra studio combining client-side hand landmark detection with multimodal AI inspection.",
      highlights: [
        "Client-side @mediapipe/tasks-vision (HandLandmarker) detects 21 anatomical hand landmarks locally before analysis",
        "Decodes 8 major palm lines (Rekhas) and 9 planetary mounts (Graha Parvats)",
        "Identifies auspicious & cautionary palm markings (e.g., Money Triangle, Matsya, Trishul) and age-based 18-to-72+ Aayu timelines",
        "SHA-256 content caching, rate limiting, and biometric purge controls inside hast-rekha-analyze",
        "Automated visual feature extraction is clearly separated from traditional palmistry interpretations (no medical or clinical claims)",
      ],
      screenshot: {
        src: palmistryImg,
        alt: "Astromology Hast Rekha 21-Keypoint Neural Vision palm analyzer",
        caption:
          "Hast Rekha analyzer overlaying 21 neural keypoints, 8 Rekhas, and 9 planetary mounts across palm photography.",
      },
    },
    {
      number: "04",
      title: "Intelligent Vaastu Analysis",
      summary:
        "Spatial energy diagnostics spanning 8 cardinal/ordinal directions, 5 Panchatattva elements, room-level audits, and a 16-zone MahaVastu angular matrix.",
      highlights: [
        "16-Zone MahaVastu Master Studio implementing 22.5-degree angular sectors across 360 degrees and 45 Devata zones",
        "Floor-plan analyzer and directional compass utilities for Home, Office, and Industrial Vaastu",
        "Room-specific assessments covering kitchen, master bedroom, entrance doorways, and Astro-Vaastu alignment",
        "Non-demolition corrective suggestions mapped to elemental balance",
      ],
      screenshot: {
        src: vaastu16Img,
        alt: "Astromology 16-Zone MahaVastu Master Studio interface",
        caption:
          "16-Zone MahaVastu Master Studio computing 22.5-degree micro-sectors, elemental balance, and non-demolition remedies.",
      },
    },
    {
      number: "05",
      title: "Automated Personalized Report Generation",
      summary:
        "End-to-end report pipeline turning computed chart, numerology, palmistry, and Vaastu outputs into structured, downloadable PDF dossiers.",
      highlights: [
        "24+ curated report offerings (29 cataloged dossier definitions across 5 categories in reportsCatalog.ts)",
        "Covers Kundli Detailed, Hast Rekha Dossier, Career & Finance, Marriage, Mahadasha, Numerology, and Vaastu reports",
        "Automated client PDF generation via html2pdf.js and print-ready dossier layouts",
        "Server-side dispatch workflows supporting automated email (send-report-email) and WhatsApp delivery",
      ],
      screenshot: {
        src: reportsImg,
        alt: "Astromology Personalized Reports catalog displaying Kundli Detailed and Hast Rekha dossiers",
        caption:
          "Report Catalogue studio offering 24+ downloadable dossiers with deliverables, scope depth, and instant PDF generation.",
      },
    },
    {
      number: "06",
      title: "Predictive Timing and Personalized Guidance",
      summary:
        "Time-series planetary analysis engines surfacing Mahadasha transitions, transit windows, and auspicious timing lookups grounded in traditional Jyotish rules.",
      highlights: [
        "Mahadasha and Antardasha chronological timeline breakdowns",
        "Current planetary transits (Gochar), Sade Sati phase detection, and yearly cosmic outlooks",
        "Daily Panchang, Abhijit Muhurat windows, Prashna Kundli, and Lal Kitab / Mantra remedies",
        "Presented strictly as traditional astrological computations and cultural guidance",
      ],
      screenshot: {
        src: vaastuImg,
        alt: "Astromology Vaastu overview with 30+ interactive utilities and AI floor-plan analyzer",
        caption:
          "Integrated spatial Vaastu utilities, recommendation cards, and daily alignment workflows.",
      },
    },
    {
      number: "07",
      title: "Unified Digital Astrology Ecosystem & Tara Hybrid RAG",
      summary:
        "33+ instant cosmic calculators and a bilingual (English / Hindi) AI consultation agent backed by an audited 5-domain Hybrid RAG pipeline.",
      highlights: [
        "33 utilities in toolsCatalog.ts across 7 disciplines (Quick, Daily, Astrology, Numerology, Vaastu, Compatibility, Esoteric)",
        "Tara AI assistant grounded by deterministic tool pre-execution (expert-tools.ts) before LLM synthesis",
        "Multi-domain Hybrid RAG (pgvector + tsvector + RRF) using 1536-dim OpenAI text-embedding-3-small vectors",
        "Query decomposition (query-decomposer.ts), conversational query reformulation, and Cohere rerank-v3.5 / heuristic reranking",
        "Automated grounding validation, contradiction detection, retrieval logging, and RAGAS / golden evaluation suites",
      ],
      technicalDifferentiator:
        "Unlike ungrounded chat wrappers, Tara pre-computes chart/numerology math, decomposes multi-hop queries, reranks classical citations, and validates response grounding post-stream.",
      screenshot: {
        src: taraImg,
        alt: "Astromology Tara AI consultation interface and Shastric advisory standards",
        caption:
          "Tara consultation studio combining authenticated chat persistence, classical advisory grounding, and bilingual support.",
      },
      flowDiagram: {
        title: "Tara Multi-Domain Hybrid RAG & Grounding Flow",
        subtitle: "Verified retrieval, reranking, and validation architecture in supabase/functions/",
        nodes: [
          { label: "Edge & Auth Check", detail: "Human verification, user profile & active birth context" },
          { label: "Deterministic Tools", detail: "expert-tools.ts runs Kundli/Numerology pre-checks" },
          { label: "Query Expansion", detail: "query-reformulator.ts & query-decomposer.ts" },
          { label: "OpenAI 1536-dim", detail: "L2-normalized text-embedding-3-small with LRU cache" },
          { label: "pgvector + tsvector", detail: "Hybrid semantic + keyword retrieval across 5 domains" },
          { label: "Cross-Encoder Rerank", detail: "Cohere rerank-v3.5 with classical authority fallback" },
          { label: "Groq / Gemini Stream", detail: "SSE response generation with em-dash sanitization" },
          { label: "Grounding Validator", detail: "Post-stream consistency check & retrieval logging" },
        ],
      },
    },
  ],
  architecture: {
    conceptualNote:
      "6-layer architectural view matching Astromology's implemented React SPA, Supabase Edge Functions, pgvector RAG modules, and Oracle Cloud Swiss Ephemeris service.",
    layers: [
      {
        layerNumber: "L1",
        name: "Presentation Layer",
        role: "Responsive bilingual astrology, numerology, Vaastu, and palmistry interfaces",
        modules: [
          "Astrology & Kundli Studio",
          "Numerology & Name Correction Hub",
          "Hast Rekha Palm Scanner UI",
          "16-Zone Vaastu & Leaflet Maps",
          "Reports Catalog & Tara Chat UI",
        ],
      },
      {
        layerNumber: "L2",
        name: "Application Layer",
        role: "Authentication, quota governance, edge verification, and service orchestration",
        modules: [
          "Supabase Auth & Profiles",
          "Cloudflare Edge Bot Verification",
          "Plan Quotas & AI Rate Limiter",
          "Razorpay Payment & Webhooks",
          "Bilingual i18next Context (EN / HI)",
        ],
      },
      {
        layerNumber: "L3",
        name: "Computational Engines",
        role: "Deterministic astronomical and mathematical computation pipelines",
        modules: [
          "Swiss Ephemeris Service (Oracle Cloud)",
          "kundli-proxy Edge Gateway",
          "Chaldean & Pythagorean Numerology Engines",
          "Lo Shu & Name Correction Math",
          "16-Zone MahaVastu Directional Matrix",
        ],
      },
      {
        layerNumber: "L4",
        name: "AI & Analysis Services",
        role: "Computer vision, multi-domain hybrid RAG, and grounded LLM streaming",
        modules: [
          "MediaPipe 21-Keypoint HandLandmarker",
          "Gemini Vision Palm Inspection",
          "5-Domain pgvector + tsvector Hybrid RAG",
          "Query Decomposer, Reformulator & Reranker",
          "Grounding & Contradiction Validators",
        ],
      },
      {
        layerNumber: "L5",
        name: "Reporting Services",
        role: "Structured dossier rendering, PDF generation, and multi-channel delivery",
        modules: [
          "29 Cataloged Report Templates",
          "html2pdf.js Instant PDF Export",
          "Print-Ready Shastric Dossiers",
          "Email Report Dispatch (send-report-email)",
          "WhatsApp Delivery Integration",
        ],
      },
      {
        layerNumber: "L6",
        name: "Infrastructure Layer",
        role: "Multi-cloud compute, vector storage, edge delivery, and observability",
        modules: [
          "Oracle Cloud (Dedicated Kundli API)",
          "Supabase (PostgreSQL, pgvector, 17 Edge Functions)",
          "Cloudflare Frontend Delivery",
          "RAG Observability & Golden Eval Scripts",
          "SHA-256 Analysis Caching",
        ],
      },
    ],
    workflows: [
      {
        id: "kundli-oci",
        title: "Oracle Cloud Swiss Ephemeris Kundli Flow",
        badge: "Computational Core",
        description:
          "How birth coordinates are authenticated, rate-limited, and routed to the dedicated Swiss Ephemeris engine on Oracle Cloud.",
        steps: [
          {
            step: "01",
            component: "Birth Coordinates & Auth",
            detail:
              "User submits birth date, time, latitude, longitude, and timezone with authenticated JWT session.",
          },
          {
            step: "02",
            component: "kundli-proxy Edge Function",
            detail:
              "Checks per-plan daily chart quotas (Free: 5/day, Paid: 50/day), logs request state, and signs upstream request.",
          },
          {
            step: "03",
            component: "Oracle Cloud Swiss Ephemeris",
            detail:
              "Dedicated Kundli service computes Nirayana Lahiri planetary longitudes, D1-D60 charts, Shadbala, and Dashas.",
          },
          {
            step: "04",
            component: "Visual Patrika & Grounding",
            detail:
              "Returns structured chart JSON cached for UI visualization and deterministic Tara AI chartPrefix grounding.",
          },
        ],
      },
      {
        id: "tara-rag",
        title: "Tara Hybrid RAG & Validation Flow",
        badge: "AI Pipeline",
        description:
          "Multi-stage retrieval pipeline combining deterministic domain tools, hybrid vector/keyword search, reranking, and post-stream validation.",
        steps: [
          {
            step: "01",
            component: "Tool Grounding & Query Expansion",
            detail:
              "expert-tools.ts resolves factual chart/numerology baselines while query-decomposer and reformulator enrich ambiguous turns.",
          },
          {
            step: "02",
            component: "1536-dim Embeddings & Hybrid Match",
            detail:
              "Generates cached L2-normalized OpenAI embeddings and runs pgvector cosine + tsvector RRF across 5 domain corpora.",
          },
          {
            step: "03",
            component: "Cross-Encoder Reranking",
            detail:
              "Cohere rerank-v3.5 (with classical authority heuristic fallback) prioritizes authoritative source passages.",
          },
          {
            step: "04",
            component: "SSE Stream & Validation",
            detail:
              "Groq / Gemini streams EN or HI guidance while validateGrounding and retrieval-logger audit faithfulness.",
          },
        ],
      },
    ],
  },
  techStack: [
    {
      category: "Computational Engineering",
      items: [
        {
          name: "Swiss Ephemeris",
          detail: "Reproducible astronomical planetary, Nakshatra, and divisional chart math",
        },
        {
          name: "Oracle Cloud Kundli API",
          detail: "Dedicated upstream computation service proxied via kundli-proxy",
        },
        {
          name: "Numerology & Vaastu Engines",
          detail: "Deterministic Chaldean, Pythagorean, Lo Shu, and 16-zone MahaVastu logic",
        },
      ],
    },
    {
      category: "AI Engineering",
      items: [
        {
          name: "Multi-Domain Hybrid RAG",
          detail: "1536-dim OpenAI embeddings + PostgreSQL pgvector + tsvector RRF across 5 domains",
        },
        {
          name: "Query Optimization & Reranking",
          detail: "Query decomposition, multi-turn reformulation, and Cohere rerank-v3.5 + heuristic fallback",
        },
        {
          name: "AI-Assisted Palmistry & Vision",
          detail: "@mediapipe/tasks-vision (21 hand landmarks) + Gemini multimodal inspection",
        },
        {
          name: "Evaluation & Guardrails",
          detail: "Grounding validator, contradiction detector, RAGAS & golden evaluation scripts",
        },
      ],
    },
    {
      category: "Backend & Reporting Engineering",
      items: [
        {
          name: "Supabase & Deno Edge Functions",
          detail: "PostgreSQL, Auth, Storage, RPCs, and 17 specialized Edge Functions",
        },
        {
          name: "Automated PDF Generation",
          detail: "html2pdf.js & structured dossier templates across 29 cataloged reports",
        },
        {
          name: "React 18 + TypeScript + i18next",
          detail: "Bilingual EN/HI SPA with Recharts, Leaflet maps, edge verification, and Razorpay",
        },
      ],
    },
    {
      category: "Infrastructure",
      items: [
        {
          name: "Oracle Cloud Infrastructure",
          detail: "Hosts dedicated Swiss Ephemeris Kundli calculation services",
        },
        {
          name: "Cloudflare",
          detail: "Global frontend asset delivery, edge caching, and human request verification",
        },
        {
          name: "Supabase Managed Platform",
          detail: "PostgreSQL pgvector storage, authentication, quotas, and Edge runtime",
        },
      ],
    },
  ],
  challenges: [
    {
      title: "Integrating Astronomical Calculations on Dedicated Cloud Infrastructure",
      problem:
        "Accurate Vedic D1-D60 charts and Vimshottari timelines cannot rely on approximate JavaScript dates or LLM estimation.",
      approach:
        "Deployed a dedicated Swiss Ephemeris Kundli service on Oracle Cloud behind an authenticated, quota-enforced Supabase Edge proxy.",
      implementation:
        "Built kundli-proxy with plan-based daily quotas, upstream timeout handling, request metadata logging in kundli_api_requests, and response caching.",
      outcome:
        "Deterministic, reproducible planetary computations delivered cleanly to UI views and AI grounding context.",
    },
    {
      title: "Preventing LLM Hallucinations in Multi-Tradition Astrology Consultations",
      problem:
        "LLMs frequently fabricate Lagna signs, planet houses, or active Mahadashas when asked personalized life-timing questions.",
      approach:
        "Combined deterministic tool pre-execution with multi-domain Hybrid RAG, query reformulation, reranking, and post-stream validation.",
      implementation:
        "Wired resolveExpertGrounding to compute facts before prompting, searched 5 pgvector domains via 1536-dim OpenAI embeddings, reranked via Cohere/heuristics, and verified output against scratchpad facts via validateGrounding.",
      outcome:
        "Every consultation stays anchored to computed chart math and traceable domain passages.",
    },
    {
      title: "Combining Computer Vision with Traditional Palmistry Without False Claims",
      problem:
        "Raw image uploads frequently include non-palm photos, poor lighting, or inconsistent framing while requiring clear scientific disclaimers.",
      approach:
        "Paired client-side MediaPipe 21-landmark detection with server-side multimodal validation, SHA-256 deduplication, and explicit interpretive framing.",
      implementation:
        "Used HandLandmarker & FaceDetector locally to validate palmar geometry, dispatched biometric summaries to hast-rekha-analyze with Gemini Vision verification, and surfaced clear traditional Samudrika Shastra context.",
      outcome:
        "Reliable palm validation, automated 8-line and 9-mount decoding, and instant local biometric purge options.",
    },
    {
      title: "Coordinating 33+ Calculators and 24+ Automated PDF Reports Consistently",
      problem:
        "Operating separate astrology, numerology, palmistry, and Vaastu tools risks inconsistent formulas and duplicated reporting workflows.",
      approach:
        "Centralized domain computation engines in shared Edge modules and standardized report catalogs and PDF exporters.",
      implementation:
        "Maintained single-source calculation logic in numerology-engine.ts, pythagorean-engine.ts, and expert-tools.ts, paired with a unified 29-report catalog exporting via html2pdf.js and email/WhatsApp hooks.",
      outcome:
        "Consistent cross-module insights and one-click downloadable dossiers across all cosmic disciplines.",
    },
  ],
  infrastructure: {
    summary:
      "Astromology separates lightweight global UI delivery on Cloudflare from stateful Supabase data/RAG pipelines and heavy Swiss Ephemeris astronomical calculations on Oracle Cloud.",
    deploymentModel: "Cloudflare Frontend + Supabase (DB, pgvector, Edge) + Oracle Cloud Kundli API",
    layers: [
      {
        layer: "Frontend Delivery",
        provider: "Cloudflare",
        scope: "Global SPA Hosting & Edge Security",
        responsibility: "Delivers the localized React 18 interface and protects chat and computation entrypoints.",
        iconKey: "cdn",
      },
      {
        layer: "Astronomical Compute",
        provider: "Oracle Cloud Infrastructure",
        scope: "Dedicated Swiss Ephemeris Kundli API",
        responsibility: "Computes planetary longitudes, divisional charts, houses, and Vimshottari periods on dedicated cloud compute.",
        iconKey: "compute",
      },
      {
        layer: "Backend & Vector DB",
        provider: "Supabase",
        scope: "PostgreSQL, pgvector, Auth & 17 Edge Functions",
        responsibility: "Runs Hybrid RAG, Numerology Engine, Hast Rekha analyzer, quotas, and report delivery hooks.",
        iconKey: "vector",
      },
      {
        layer: "AI Inference & Reranking",
        provider: "OpenAI + Groq + Gemini + Cohere",
        scope: "Embeddings, Streaming, Vision & Rerank",
        responsibility: "Provides 1536-dim embeddings, SSE chat responses, palm vision inspection, and cross-encoder reranking.",
        iconKey: "ai",
      },
    ],
  },
  results: {
    verifiedMetrics: [
      {
        value: "33+",
        label: "Cosmic Tools & Calculators",
        context: "33 verified calculators in toolsCatalog.ts across 7 disciplines",
        source: "Verified in src/toolsCatalog.ts & ToolsHubPage",
      },
      {
        value: "24+",
        label: "Personalized Reports",
        context: "29 cataloged report definitions across 5 categories with PDF export",
        source: "Verified in src/reportsCatalog.ts & ReportsHubPage",
      },
      {
        value: "5 Domains",
        label: "Hybrid pgvector RAG",
        context: "Dedicated RAG pipelines for Astrology, Numerology, Vaastu, Hast Rekha & Hybrid",
        source: "Verified in supabase/functions/_shared/",
      },
      {
        value: "16 Zones",
        label: "MahaVastu Matrix",
        context: "22.5-degree directional sectors across 360 degrees & 45 Devata fields",
        source: "Verified in MahaVaastu16ZonePage.tsx",
      },
      {
        value: "17+",
        label: "Supabase Edge Functions",
        context: "Kundli proxy, Tara SSE, Numerology engine, Hast Rekha, Razorpay & Dispatch",
        source: "Verified in supabase/functions/",
      },
      {
        value: "EN + HI",
        label: "Bilingual Architecture",
        context: "English & Hindi localization (plus 8 Indian languages in Hast Rekha)",
        source: "Verified in i18n & hastRekhaLocalization.ts",
      },
    ],
    productionCapabilities: [
      "Live production platform operating at astromology.com with dedicated Oracle Cloud Kundli compute",
      "5-domain Hybrid RAG stack with query decomposition, reformulation, Cohere reranking, and RAGAS evaluation scripts",
      "Client-side 21-landmark MediaPipe hand detection integrated with multimodal palmistry analysis",
      "Automated print-ready & downloadable PDF dossier generation across Astrology, Numerology, and Vaastu",
    ],
    verificationNote:
      "Tool counts (33), report catalog counts (29 definitions / 24+ hub display), and technical modules were directly verified in the Astromology repository. Private production traffic, registered user totals, and generated report volume are omitted rather than fabricated.",
  },
  gallery: [
    {
      id: "astro-home",
      title: "Platform Hero & Interactive Kundli Preview",
      category: "Platform Entry",
      src: overviewImg,
      alt: "Astromology landing page with live North Indian Kundli diamond preview",
      caption:
        "Astromology landing studio pairing interactive Kundli, Numerology, and Hast Rekha previews with global Panchang and Tara AI entrypoints.",
    },
    {
      id: "astro-kundli",
      title: "Vedic Janam Kundli & Swiss Ephemeris Workbench",
      category: "Astronomical Engine",
      src: kundliImg,
      alt: "Astromology Vedic Janam Kundli page showing Lahiri Ephemeris specs",
      caption:
        "Vedic Kundli studio powered by Oracle Cloud Swiss Ephemeris calculations across D1-D60 charts, Shadbala, Jaimini Karakas, and Vimshottari Dasha.",
    },
    {
      id: "astro-numerology",
      title: "Chaldean & Vedic Numerology Hub",
      category: "Numerology Engine",
      src: numerologyImg,
      alt: "Astromology Numerology Dashboard showing 24 engines",
      caption:
        "Numerology Dashboard unifying 24 mathematical engines across Chaldean name vibration, Mulank, Bhagyank, and Lo Shu diagnostics.",
    },
    {
      id: "astro-palmistry",
      title: "Hast Rekha 21-Keypoint Neural Vision Studio",
      category: "Computer Vision",
      src: palmistryImg,
      alt: "Astromology Hast Rekha page displaying 21 hand landmarks and palm lines",
      caption:
        "MediaPipe-powered 21-keypoint palm scanner decoding 8 major Rekhas, 9 Graha Parvats, and traditional Samudrika markings.",
    },
    {
      id: "astro-vaastu",
      title: "Vaastu Shastra & Floor-Plan Analyzer",
      category: "Spatial Vaastu",
      src: vaastuImg,
      alt: "Astromology Vaastu Shastra dashboard",
      caption:
        "Vaastu hub combining directional analysis, 5-element harmony scoring, and room-level guidance.",
    },
    {
      id: "astro-vaastu-16",
      title: "16-Zone MahaVastu Master Studio",
      category: "Angular Matrix",
      src: vaastu16Img,
      alt: "Astromology 16-Zone MahaVastu Master Studio page",
      caption:
        "22.5-degree angular zoning workbench analyzing 16 spatial planes, 45 Devatas, and non-demolition remedies.",
    },
    {
      id: "astro-reports",
      title: "Personalized PDF Reports Studio",
      category: "Automated Reporting",
      src: reportsImg,
      alt: "Astromology Reports Catalog showing Kundli Detailed and Hast Rekha dossiers",
      caption:
        "Downloadable report studio cataloging 24+ personalized PDF dossiers across astrology, numerology, palmistry, and Vaastu.",
    },
    {
      id: "astro-tools",
      title: "33+ Cosmic Calculators Hub",
      category: "Utilities Suite",
      src: toolsImg,
      alt: "Astromology Tools Hub listing 33+ calculators across 7 disciplines",
      caption:
        "Unified calculator hub spanning 33+ instant cosmic utilities across 7 disciplines.",
    },
    {
      id: "astro-tara",
      title: "Tara AI Consultation Interface",
      category: "Hybrid RAG AI",
      src: taraImg,
      alt: "Astromology Tara AI consultation page",
      caption:
        "Tara AI consultation studio integrating Shastric standards, saved birth context, and multi-domain RAG retrieval.",
    },
    {
      id: "astro-pdf-placeholder",
      title: "Sample Generated PDF Dossier Pages",
      category: "PDF Output",
      alt: "Placeholder for rendered Astromology PDF report pages",
      caption:
        "Rendered sample PDF dossier pages can be added after authenticated report generation.",
      placeholder: {
        title: "Sample Exported PDF Report Preview",
        neededAsset: "src/assets/case-studies/astromology/astro-sample-pdf.png",
        description:
          "Export a generated Kundli or Hast Rekha PDF dossier from an authenticated session and save page screenshots to showcase multi-page print formatting.",
      },
    },
  ],
  homepageCard: {
    title: "AI-Powered Astrology & Computational Intelligence Platform",
    description:
      "An independently engineered computational astrology ecosystem combining Swiss Ephemeris-based astronomical calculations, dedicated Kundli computation, numerology, AI-assisted palmistry, Vaastu analysis and automated personalized reporting.",
    ownershipStrip: "Independently Built | End-to-End Ownership | Live Production Platform",
    highlightBadges: [
      "Swiss Ephemeris",
      "Computational Astrology",
      "AI Integration",
      "Numerology",
      "Automated Reporting",
      "Oracle Cloud",
    ],
    quickMetrics: [
      { label: "Astrology Tools", value: "33+" },
      { label: "Personalized PDF Reports", value: "24+" },
      { label: "Kundli Engine", value: "Swiss Ephemeris" },
    ],
    coverImage: showcaseImg,
    coverAlt: "Astromology computational astrology visual showcase featuring Vedic Kundli geometry, orbital rings, and transit curves",
  },
  siblingProject: {
    name: "Code2Crack",
    route: "/projects/code2crack",
    tagline: "AI-Powered Multi-Tenant Learning & Developer Ecosystem",
  },
};
