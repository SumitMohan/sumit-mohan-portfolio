import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();

  return (
    <button
      type="button"
      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--status-emerald-border)] ring-1 ring-inset ring-white/55 dark:ring-white/5 bg-[var(--surface-card)] text-foreground hover:bg-[var(--surface-recessed)] hover:border-[var(--status-emerald-ink)]/55 shadow-xs transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
      title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
    >
      <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 text-amber-700" />
      <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 text-[var(--status-gold-ink)]" />
    </button>
  );
}
