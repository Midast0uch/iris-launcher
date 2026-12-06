import { Navigate, Route, Routes } from "react-router-dom";
import { SectionTabs } from "@/components/SectionTabs";
import IdentityPage from "@/pages/IdentityPage";
import TailscalePage from "@/pages/TailscalePage";

const IdentitySection = () => (
  <div>
    <SectionTabs
      tabs={[
        { label: "Identity", to: "/identity", end: true },
        { label: "My devices", to: "/identity/devices" },
      ]}
    />
    <Routes>
      <Route index element={<IdentityPage />} />
      <Route path="devices" element={<TailscalePage />} />
      <Route path="*" element={<Navigate to="/identity" replace />} />
    </Routes>
  </div>
);

export default IdentitySection;
