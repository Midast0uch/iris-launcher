import { Component, useEffect, useRef, type ErrorInfo, type ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { AppProvider, useApp } from "@/contexts/AppContext";
import { irisApi } from "@/lib/iris-api";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ParallaxBackground } from "@/components/dashboard/ParallaxBackground";
import { ThemeToggle } from "@/components/dashboard/ThemeToggle";
import { AnimatedRoutes } from "@/components/AnimatedRoutes";
import ModeSelectPage from "./pages/ModeSelectPage";

const queryClient = new QueryClient();

// A render error in a page would otherwise leave a blank window.
class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[IRIS] launcher render error:", error, info.componentStack);
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4 text-center">
        <p className="text-sm font-semibold text-foreground">Something went wrong in the launcher.</p>
        <p className="text-xs font-mono text-destructive max-w-md break-words">{this.state.error.message}</p>
        <button
          onClick={() => window.location.reload()}
          className="glass-card rounded-xl px-4 py-2 text-xs font-mono uppercase tracking-[0.18em] text-foreground/80 hover:text-foreground"
        >
          Reload
        </button>
      </div>
    );
  }
}

const DashboardLayout = () => (
  <SidebarProvider>
    <ParallaxBackground />
    <div className="min-h-screen flex w-full relative">
      <AppSidebar />
      <div className="flex-1 flex flex-col">
        <header className="h-12 flex items-center justify-between border-b border-border px-4 glass-subtle">
          <div className="flex items-center">
            <SidebarTrigger className="text-muted-foreground hover:text-foreground transition-colors" />
            <span className="ml-3 text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
              IRIS Launcher
            </span>
          </div>
          <ThemeToggle />
        </header>
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-5xl mx-auto">
            <ErrorBoundary>
              <AnimatedRoutes />
            </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  </SidebarProvider>
);

const AppRoutes = () => {
  const { mode, isHydrated } = useApp();
  const syncedRef = useRef(false);

  // The launcher remembers the chosen mode in localStorage, but the backend
  // reads its own config. A backend restart (keeper, rebuild) leaves the UI
  // showing Developer while the API gate still says Personal — every git and
  // GitHub call then returns 403. Push the stored choice once on startup,
  // retrying while the backend comes up. The user's choice stays authoritative.
  useEffect(() => {
    if (!isHydrated || !mode || syncedRef.current) return;
    let cancelled = false;
    const sync = async () => {
      for (let attempt = 1; attempt <= 6; attempt++) {
        try {
          await irisApi.setMode(mode);
          if (!cancelled) syncedRef.current = true;
          return;
        } catch {
          if (cancelled) return;
          await new Promise((r) => setTimeout(r, 2000));
        }
      }
      if (!cancelled) {
        console.error("[IRIS] stored mode was not synced to the backend:", mode);
      }
    };
    void sync();
    return () => { cancelled = true; };
  }, [mode, isHydrated]);

  // Prevent premature redirects while localStorage is being read.
  // On first paint mode is null; without hydration gating every route
  // redirects to /mode-select even when the user already has a mode saved.
  if (!isHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-xs font-mono text-muted-foreground">Loading…</div>
      </div>
    );
  }

  // Keep the <Routes> tree stable — React Router v6 recreates its internal
  // context when <Routes> children change, which breaks navigate() calls that
  // were initiated from a component inside the old tree.  By always rendering
  // the same routes and only swapping the *-route element we avoid that bug.
  return (
    <Routes>
      <Route path="/mode-select" element={<ModeSelectPage />} />
      <Route
        path="*"
        element={mode ? <DashboardLayout /> : <Navigate to="/mode-select" replace />}
      />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AppProvider>
          {/* HashRouter, not BrowserRouter. A packaged build serves this
              window from tauri://localhost/launcher/index.html, where a path
              push like /mode-select resolves against the BUNDLE ROOT and 404s —
              there is no dev server to rewrite it. Routing in the fragment
              never leaves index.html, and behaves identically on :8080. */}
          <HashRouter>
            <AppRoutes />
          </HashRouter>
        </AppProvider>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
