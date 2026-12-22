import { Navigate, Route, Routes } from "react-router-dom";
import { Tabs } from "@/components/home/ui";
import IdentityPage from "@/pages/IdentityPage";
import DevicesPage from "@/pages/DevicesPage";

const IdentitySection = () => (
  <div>
    <Tabs
      tabs={[
        { label: "Identity", to: "/identity", end: true },
        { label: "My devices", to: "/identity/devices" },
      ]}
    />
    <Routes>
      <Route index element={<IdentityPage />} />
      <Route path="devices" element={<DevicesPage />} />
      <Route path="*" element={<Navigate to="/identity" replace />} />
    </Routes>
  </div>
);

export default IdentitySection;
