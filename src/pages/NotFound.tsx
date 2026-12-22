import { useNavigate } from "react-router-dom";
import { Page } from "@/components/home/ui";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <Page title="There is nothing here." lead="This page is not a part of IRIS Home any more.">
      <button type="button" className="ih-go" onClick={() => navigate("/")}>Go to Home</button>
    </Page>
  );
};

export default NotFound;
