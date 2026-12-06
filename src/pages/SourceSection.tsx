import { Navigate, Route, Routes } from "react-router-dom";
import { useApp } from "@/contexts/AppContext";
import { SectionTabs } from "@/components/SectionTabs";
import GitPage from "@/pages/GitPage";
import GitHubPage from "@/pages/GitHubPage";
import DiffReviewPage from "@/pages/DiffReviewPage";

/**
 * IRIS Source: IRIS's OWN code, which the agent may change in Developer mode
 * (self-modification). It is not a list of the user's projects — those live in
 * the chat window's project bar, where the agent works in them. Owner,
 * 2026-12-06: one name per thing, so "Projects" no longer means two things.
 */
const SourceSection = () => {
  const { mode } = useApp();
  if (mode !== "developer") return <Navigate to="/settings" replace />;

  return (
    <div>
      <SectionTabs
        tabs={[
          { label: "Source", to: "/source", end: true },
          { label: "GitHub", to: "/source/github" },
          { label: "Diff Review", to: "/source/diff" },
        ]}
      />
      <Routes>
        <Route index element={<GitPage />} />
        <Route path="github" element={<GitHubPage />} />
        <Route path="diff" element={<DiffReviewPage />} />
        <Route path="*" element={<Navigate to="/source" replace />} />
      </Routes>
    </div>
  );
};

export default SourceSection;
