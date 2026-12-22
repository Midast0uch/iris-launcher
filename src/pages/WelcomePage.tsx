import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MODES } from "@/pages/SettingsPage";
import { Full, Panel, Pick } from "@/components/home/ui";
import { useMarkState } from "@/components/home/stage";
import { useIRISMode } from "@/hooks/use-iris-mode";
import { openIris } from "@/lib/open-iris";

/** The first start: the name IRIS turns into the mark. */
const WelcomePage = () => {
  const { setMode } = useIRISMode();
  const navigate = useNavigate();
  const [named, setNamed] = useState(false);
  useMarkState(named ? "rest" : "name");
  useEffect(() => {
    const t = setTimeout(() => setNamed(true), 1500);
    return () => clearTimeout(t);
  }, []);

  const choose = async (mode: "personal" | "developer") => {
    // Navigate FIRST: setMode renders again and can unmount this page, which makes navigate() stale.
    navigate("/");
    await setMode(mode);
    void openIris(mode);
  };

  return (
    <Full title="Hello. How do you want to use IRIS?" lead="You can change this later in Settings.">
      <div className="body">
        <Panel label="Mode">
          {MODES.map((m) => <Pick key={m.id} on={false} title={m.title} text={m.text} onPick={() => void choose(m.id)} />)}
        </Panel>
      </div>
    </Full>
  );
};

export default WelcomePage;
