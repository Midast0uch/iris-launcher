import { Navigate, Route, Routes } from "react-router-dom";
import { useApp } from "@/contexts/AppContext";
import { Tabs } from "@/components/home/ui";
import SourcePage from "@/pages/SourcePage";
import GitHubPage from "@/pages/GitHubPage";
import ReviewPage from "@/pages/ReviewPage";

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
      <Tabs
        tabs={[
          { label: "Source", to: "/source", end: true },
          { label: "GitHub", to: "/source/github" },
          { label: "Review", to: "/source/diff" },
        ]}
      />
      <Routes>
        <Route index element={<SourcePage />} />
        <Route path="github" element={<GitHubPage />} />
        <Route path="diff" element={<ReviewPage />} />
        <Route path="*" element={<Navigate to="/source" replace />} />
      </Routes>
    </div>
  );
};

export default SourceSection;
