import {
  Mail,
  Linkedin,
  Github,
  ExternalLink,
  GraduationCap,
  Heart,
  MessageCircle,
  Globe,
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
      href: "https://www.linkedin.com/in/sumit-mohan-dsa-expert/",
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
      <div className="section-container pt-14 pb-20 sm:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-10 mb-12">
          {/* Column 1: Brand & Status */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground shadow-sm shrink-0">
                <Logo className="w-6 h-6" />
              </div>
              <div className="flex flex-col items-start min-w-0">
                <span className="font-heading text-base font-bold text-foreground tracking-[-0.02em] leading-tight">
                  Sumit Mohan
                </span>
                <span className="text-[10px] font-mono font-semibold tracking-[0.14em] ink-emerald uppercase leading-tight mt-0.5">
                  Principal GenAI Architect
                </span>
              </div>
            </div>

            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-5">
              Architecting production-grade GenAI systems, multi-agent pipelines, and
              high-throughput machine learning infrastructure.
            </p>

            <StatusPill tone="emerald" pulse>
              Available for GenAI Roles
            </StatusPill>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="font-mono text-[11px] font-bold text-muted-foreground uppercase tracking-[0.18em] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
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
          <div>
            <h4 className="font-mono text-[11px] font-bold text-muted-foreground uppercase tracking-[0.18em] mb-4">
              Ecosystem
            </h4>
            <div className="space-y-2.5">
              {ecosystemProjects.map((proj) => (
                <div
                  key={proj.name}
                  className="p-3 rounded-2xl tactile-card hover:border-[var(--surface-border-strong)] transition-all group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <Link
                      to={proj.caseStudy}
                      className="text-xs font-bold text-foreground hover:ink-emerald transition-colors"
                    >
                      {proj.name} Case Study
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
                className="flex items-center gap-2.5 p-3 rounded-2xl tactile-card hover:border-[var(--surface-border-strong)] transition-all text-xs font-semibold text-foreground hover:ink-emerald"
              >
                <GraduationCap className="w-4 h-4 ink-emerald shrink-0" />
                <span>Google Scholar Citations (100+)</span>
              </a>
            </div>
          </div>

          {/* Column 4: Direct Contact & Social */}
          <div>
            <h4 className="font-mono text-[11px] font-bold text-muted-foreground uppercase tracking-[0.18em] mb-4">
              Direct Contact
            </h4>
            <div className="space-y-2.5 mb-5">
              <a
                href="mailto:sumitmohan91@gmail.com"
                className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-foreground transition-colors group"
              >
                <div className="w-8 h-8 rounded-xl tactile-card flex items-center justify-center text-muted-foreground group-hover:ink-emerald transition-colors shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span className="truncate font-mono">sumitmohan91@gmail.com</span>
              </a>

              <a
                href="https://wa.me/919990562197"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs text-muted-foreground hover:text-foreground transition-colors group"
              >
                <div className="w-8 h-8 rounded-xl tactile-card flex items-center justify-center text-muted-foreground group-hover:ink-emerald transition-colors shrink-0">
                  <MessageCircle className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono">+91-99905-62197</span>
              </a>
            </div>

            <h5 className="text-[10.5px] font-mono font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
              Social Profiles
            </h5>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="w-9 h-9 rounded-xl tactile-card flex items-center justify-center text-muted-foreground hover:ink-emerald hover:border-[var(--surface-border-strong)] hover:-translate-y-0.5 transition-all"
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
        <div className="pt-6 border-t border-[var(--surface-border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p className="font-mono">
            © {currentYear} Sumit Mohan. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 font-medium">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600 dark:text-rose-400 dark:fill-rose-400" />
            <span>for high-scale AI</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
