import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import OverviewPage from "@/pages/OverviewPage";
import SourceSection from "@/pages/SourceSection";
import IdentitySection from "@/pages/IdentitySection";
import SettingsPage from "@/pages/SettingsPage";
import NotFound from "@/pages/NotFound";

export function AnimatedRoutes() {
  const location = useLocation();
  // Key on the top-level section only, so tab switches inside a section do
  // not replay the whole page transition.
  const section = location.pathname.split("/")[1] ?? "";

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={section}>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/source/*" element={<SourceSection />} />
        <Route path="/identity/*" element={<IdentitySection />} />
        <Route path="/settings" element={<SettingsPage />} />
        {/* Old URLs */}
        <Route path="/wallet" element={<Navigate to="/identity" replace />} />
        <Route path="/wallet/devices" element={<Navigate to="/identity/devices" replace />} />
        <Route path="/tailscale" element={<Navigate to="/identity/devices" replace />} />
        <Route path="/projects" element={<Navigate to="/source" replace />} />
        <Route path="/projects/git" element={<Navigate to="/source" replace />} />
        <Route path="/projects/github" element={<Navigate to="/source/github" replace />} />
        <Route path="/projects/diff" element={<Navigate to="/source/diff" replace />} />
        <Route path="/developer/git" element={<Navigate to="/source" replace />} />
        <Route path="/developer/github" element={<Navigate to="/source/github" replace />} />
        <Route path="/developer/diff" element={<Navigate to="/source/diff" replace />} />
        <Route path="/developer/*" element={<Navigate to="/source" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}
