import { Component, useEffect, useRef, type ErrorInfo, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import { Rail } from "@/components/home/Rail";
import { MarkLayer } from "@/components/home/stage";
import { AppProvider, useApp } from "@/contexts/AppContext";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";
import { useHow } from "@/hooks/use-how";
import { irisApi } from "@/lib/iris-api";
import HomePage from "@/pages/HomePage";
import IdentitySection from "@/pages/IdentitySection";
import NotFound from "@/pages/NotFound";
import SettingsPage from "@/pages/SettingsPage";
import SourceSection from "@/pages/SourceSection";
import WelcomePage from "@/pages/WelcomePage";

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
      <div className="ih-in">
        <h1>Something went wrong in IRIS Home.</h1>
        <p className="lead">{this.state.error.message}</p>
        <button type="button" className="ih-go" onClick={() => window.location.reload()}>Load it again</button>
      </div>
    );
  }
}

const Layout = () => {
  const how = useHow();
  return (
    <div className="ih">
      <Rail status={how.status} detail={how.detail} />
      <main className="ih-page">
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/source/*" element={<SourceSection />} />
            <Route path="/identity/*" element={<IdentitySection />} />
            <Route path="/settings" element={<SettingsPage />} />
            {/* Old URLs */}
            <Route path="/wallet" element={<Navigate to="/identity" replace />} />
            <Route path="/wallet/devices" element={<Navigate to="/identity/devices" replace />} />
            <Route path="/tailscale" element={<Navigate to="/identity/devices" replace />} />
            {["/projects", "/developer"].flatMap((old) => [
              <Route key={old} path={`${old}/github`} element={<Navigate to="/source/github" replace />} />,
              <Route key={`${old}d`} path={`${old}/diff`} element={<Navigate to="/source/diff" replace />} />,
              <Route key={`${old}x`} path={`${old}/*`} element={<Navigate to="/source" replace />} />,
            ])}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>
    </div>
  );
};

const AppRoutes = () => {
  const { mode, isHydrated } = useApp();
  const { theme } = useTheme();
  const how = useHow();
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

  // On first paint mode is null; without this gate every route goes to the
  // welcome page even when the user already has a mode saved.
  if (!isHydrated) return null;

  // Keep the <Routes> tree stable — React Router v6 recreates its internal
  // context when <Routes> children change, which breaks navigate() calls that
  // were initiated from a component inside the old tree.
  return (
    <>
      <Routes>
        <Route path="/mode-select" element={<WelcomePage />} />
        <Route path="*" element={mode ? <Layout /> : <Navigate to="/mode-select" replace />} />
      </Routes>
      <MarkLayer state={how.mark} />
      <Toaster theme={theme} position="bottom-right" />
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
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
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
