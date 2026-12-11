import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { StatusPill } from "@/components/ui/tactile-primitives";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="tactile-card rounded-3xl p-8 max-w-md w-full text-center space-y-4">
        <StatusPill tone="crimson">Error 404</StatusPill>
        <h1 className="font-heading text-4xl font-semibold text-foreground">Page Not Found</h1>
        <p className="text-sm text-muted-foreground">
          The requested route does not exist on this portfolio.
        </p>
        <a
          href="/"
          className="btn-obsidian inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-2xl text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
