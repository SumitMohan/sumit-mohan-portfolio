import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Mail, Share2, FileText } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { StatusPill, TactileActionRow } from "@/components/ui/tactile-primitives";
import { QuickConnectSheet } from "@/components/ui/QuickConnectSheet";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#architecture", label: "Architecture" },
  { href: "#expertise", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#publications", label: "Research" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";
  const isProjectsRoute = location.pathname.startsWith("/projects");

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 4);

      if (!isHomePage) {
        setActiveSection(isProjectsRoute ? "projects" : "");
        return;
      }

      const sections = navLinks.map((l) => l.href.replace("#", ""));
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220 && rect.bottom >= 120) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage, isProjectsRoute]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (isHomePage) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/${href}`);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all duration-300 ${
          isScrolled
            ? "py-2 bg-background/95 border-b border-[var(--surface-border)] shadow-xs"
            : "py-2.5 sm:py-3 bg-background/90 border-b border-[var(--surface-border)]"
        }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between gap-2">
            {/* Brand Lockup */}
            <a
              href="/"
              className="group focus:outline-none min-w-0"
              onClick={(e) => {
                e.preventDefault();
                if (isHomePage) {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                  navigate("/");
                }
              }}
            >
              <div className="flex items-center gap-2.5 px-2.5 py-1.5 sm:px-3 rounded-2xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/60 dark:ring-white/5 bg-[var(--surface-card)] shadow-[var(--shadow-card)] hover:border-[var(--status-emerald-ink)]/55 transition-all duration-200 min-w-0">
                <div className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-primary text-primary-foreground shrink-0 group-hover:scale-105 transition-transform">
                  <Logo className="w-5 h-5" />
                </div>

                <div className="h-5 w-px hidden sm:block bg-[var(--surface-border)] shrink-0" />

                <div className="flex flex-col min-w-0 pr-1">
                  <span className="font-heading text-[16px] sm:text-[18px] font-bold tracking-[-0.015em] leading-none text-foreground truncate">
                    Sumit Mohan
                  </span>
                  <span className="hidden sm:block text-[9px] font-mono font-semibold tracking-[0.1em] uppercase mt-0.5 leading-none ink-emerald truncate">
                    Principal GenAI Architect
                  </span>
                  <span className="sm:hidden text-[8.5px] font-mono font-semibold tracking-[0.09em] uppercase mt-0.5 leading-none ink-emerald truncate">
                    GenAI Architect
                  </span>
                </div>
              </div>
            </a>

            {/* Desktop Segmented Pill Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center p-1 rounded-full border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/60 dark:ring-white/5 bg-[var(--surface-card)] shadow-[var(--shadow-card)]"
            >
              {navLinks.map((link) => {
                const sectionId = link.href.replace("#", "");
                const isActive = activeSection === sectionId;
                return (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className={`relative px-3 py-1.5 text-xs font-semibold rounded-full transition-colors duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isActive
                        ? "text-[var(--status-gold-ink)]"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-pill"
                        className="absolute inset-0 rounded-full bg-[var(--status-gold-bg)] border border-[var(--status-gold-border)]"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsConnectOpen(true)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/55 dark:ring-white/5 bg-[var(--surface-card)] text-muted-foreground hover:text-foreground hover:bg-[var(--surface-recessed)] hover:border-[var(--status-emerald-ink)]/55 shadow-xs transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Quick Connect and Share"
                title="Quick Connect & Share"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <ThemeToggle />
              <Button
                size="sm"
                className="btn-obsidian font-semibold text-xs h-9 px-4 rounded-full"
                onClick={() => handleNavClick("#contact")}
              >
                <Mail className="w-3.5 h-3.5" />
                Get in Touch
              </Button>
            </div>

            {/* Mobile & Tablet Actions */}
            <div className="flex lg:hidden items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsConnectOpen(true)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/55 dark:ring-white/5 bg-[var(--surface-card)] text-foreground hover:bg-[var(--surface-recessed)] hover:border-[var(--status-emerald-ink)]/55 shadow-xs transition-colors"
                aria-label="Quick Connect and Share"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <ThemeToggle />
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/55 dark:ring-white/5 bg-[var(--surface-card)] text-foreground hover:bg-[var(--surface-recessed)] hover:border-[var(--status-emerald-ink)]/55 shadow-xs transition-colors"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile / Tablet Tactile Drawer */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className="lg:hidden mt-2.5 p-4 rounded-3xl border border-[var(--surface-border)] bg-[var(--surface-card)] shadow-[var(--shadow-sheet)] max-h-[82vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between px-1 pb-3 mb-3 border-b border-[var(--surface-border)]">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Navigation Menu
                  </span>
                  <StatusPill tone="emerald" pulse>
                    Available
                  </StatusPill>
                </div>

                <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {navLinks.map((link) => {
                    const sectionId = link.href.replace("#", "");
                    const isActive = activeSection === sectionId;
                    return (
                      <button
                        key={link.href}
                        type="button"
                        onClick={() => handleNavClick(link.href)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm font-semibold transition-all border ${
                          isActive
                            ? "bg-[var(--status-gold-bg)] border-[var(--status-gold-border)] text-[var(--status-gold-ink)]"
                            : "bg-transparent border-transparent text-foreground hover:bg-[var(--surface-recessed)]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="font-mono text-[10px] opacity-60">#{sectionId}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-3 pt-3 border-t border-[var(--surface-border)] space-y-2">
                  <TactileActionRow
                    icon={FileText}
                    label="View Resume"
                    sublabel="Open PDF in New Tab"
                    href="/Resume.pdf"
                    external
                  />
                  <Button
                    className="w-full btn-obsidian rounded-2xl h-11 font-semibold text-sm"
                    onClick={() => handleNavClick("#contact")}
                  >
                    <Mail className="w-4 h-4" />
                    Get in Touch
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <QuickConnectSheet open={isConnectOpen} onOpenChange={setIsConnectOpen} />
    </>
  );
};

export default Header;
