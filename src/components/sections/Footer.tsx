import {
  Mail,
  Linkedin,
  Github,
  ExternalLink,
  GraduationCap,
  MessageCircle,
  Globe,
  FileText,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Logo } from "@/components/ui/Logo";
import { StatusPill } from "@/components/ui/tactile-primitives";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  const socialLinks = [
    { icon: Mail, href: "mailto:sumitmohan91@gmail.com", label: "Email" },
    { icon: MessageCircle, href: "https://wa.me/919990562197", label: "WhatsApp" },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/sumit-mohan-ai-architect",
      label: "LinkedIn",
    },
    { icon: Github, href: "https://github.com/SumitMohan", label: "GitHub" },
    {
      icon: GraduationCap,
      href: "https://scholar.google.com/citations?user=EVVD-Z0AAAAJ&hl=en",
      label: "Google Scholar",
    },
    { icon: Globe, href: "https://www.astromology.com", label: "Astromology" },
    { icon: ExternalLink, href: "https://www.code2crack.com", label: "Code2Crack" },
  ];

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Architecture", href: "#architecture" },
    { label: "Skills", href: "#expertise" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Research", href: "#publications" },
    { label: "Contact", href: "#contact" },
  ];

  const ecosystemProjects = [
    {
      name: "Astromology.com",
      desc: "Computational astrology & multi-domain hybrid RAG platform.",
      caseStudy: "/projects/astromology",
      liveUrl: "https://www.astromology.com",
    },
    {
      name: "Code2Crack.com",
      desc: "Multi-tenant EdTech SaaS with Judge0 & ARIA assistant.",
      caseStudy: "/projects/code2crack",
      liveUrl: "https://www.code2crack.com",
    },
  ];

  return (
    <footer className="relative bg-[var(--surface-recessed)] border-t border-[var(--surface-border)] transition-colors duration-300">
      <div className="section-container pt-12 sm:pt-14 pb-20 sm:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 mb-10">
          {/* Column 1: Brand & Positioning */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground shadow-sm shrink-0">
                <Logo className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-start min-w-0">
                <span className="font-heading text-lg font-bold text-foreground tracking-[-0.02em] leading-tight">
                  Sumit Mohan
                </span>
                <span className="text-[10px] font-mono font-semibold tracking-[0.12em] ink-emerald uppercase leading-tight mt-0.5">
                  GenAI Engineer &amp; AI Architect
                </span>
              </div>
            </div>

            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed max-w-sm">
              GenAI Engineer, AI Systems Architect &amp; Independent Product Builder with 8+ years of experience building production AI platforms.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <StatusPill tone="emerald" pulse className="text-[10px]">
                Open to GenAI &amp; Tech Leadership
              </StatusPill>
              <a
                href="/Resume.pdf"
                download="Sumit_Mohan_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full tactile-card text-[11px] font-mono font-semibold text-foreground hover:border-[var(--status-emerald-ink)]/55 transition-colors"
              >
                <FileText className="w-3 h-3 ink-emerald" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-bold text-muted-foreground uppercase tracking-[0.18em] mb-4">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={`/${link.href}`}
                    onClick={(e) => {
                      if (isHomePage) {
                        e.preventDefault();
                        document
                          .querySelector(link.href)
                          ?.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="text-muted-foreground hover:text-foreground text-xs sm:text-sm transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--surface-border-strong)] group-hover:bg-[var(--status-emerald-ink)] transition-colors" />
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Ecosystem */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-bold text-muted-foreground uppercase tracking-[0.18em] mb-4">
              Live Ecosystem
            </h4>
            <div className="space-y-2.5">
              {ecosystemProjects.map((proj) => (
                <div
                  key={proj.name}
                  className="p-3 rounded-2xl tactile-card tactile-card-interactive luminous-sheen transition-all group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <Link
                      to={proj.caseStudy}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground hover:ink-emerald transition-colors min-w-0 truncate"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: "var(--status-emerald-ink)" }}
                      />
                      <span className="truncate">{proj.name} Case Study</span>
                    </Link>
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${proj.name} live platform`}
                      className="text-muted-foreground hover:ink-emerald transition-colors shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-[11px] text-muted-foreground line-clamp-1">
                    {proj.desc}
                  </p>
                </div>
              ))}

              <a
                href="https://scholar.google.com/citations?user=EVVD-Z0AAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2.5 p-3 rounded-2xl tactile-card tactile-card-interactive text-xs font-semibold text-foreground hover:ink-emerald transition-all"
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <GraduationCap className="w-4 h-4 ink-emerald shrink-0" />
                  <span className="truncate">Google Scholar Citations (100+)</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              </a>
            </div>
          </div>

          {/* Column 4: Direct Contact & Social */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[11px] font-bold text-muted-foreground uppercase tracking-[0.18em] mb-4">
              Direct Contact
            </h4>
            <div className="space-y-2.5 mb-5">
              <a
                href="mailto:sumitmohan91@gmail.com"
                className="flex items-center gap-2.5 p-2.5 rounded-2xl tactile-card tactile-card-interactive text-xs text-muted-foreground hover:text-foreground transition-all group min-w-0"
              >
                <div className="w-8 h-8 rounded-xl tactile-inset flex items-center justify-center text-muted-foreground group-hover:ink-emerald transition-colors shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span className="truncate font-mono">sumitmohan91@gmail.com</span>
              </a>

              <a
                href="https://wa.me/919990562197"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-2.5 rounded-2xl tactile-card tactile-card-interactive text-xs text-muted-foreground hover:text-foreground transition-all group min-w-0"
              >
                <div className="w-8 h-8 rounded-xl tactile-inset flex items-center justify-center text-muted-foreground group-hover:ink-emerald transition-colors shrink-0">
                  <MessageCircle className="w-3.5 h-3.5" />
                </div>
                <span className="truncate font-mono">+91-99905-62197</span>
              </a>
            </div>

            <h5 className="text-[10.5px] font-mono font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
              Social Profiles
            </h5>
            <div className="flex flex-wrap gap-1.5">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl tactile-card flex items-center justify-center text-muted-foreground hover:ink-emerald hover:border-[var(--status-emerald-ink)]/55 hover:-translate-y-0.5 transition-all"
                    aria-label={link.label}
                    title={link.label}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="pt-6 border-t border-[var(--surface-border)] flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-muted-foreground text-center sm:text-left">
          <p className="font-mono">
            © {currentYear} Sumit Mohan. All rights reserved.
          </p>

          <p className="font-mono text-[11px] text-muted-foreground">
            End-to-End AI Engineering · Independent Product Builder
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
