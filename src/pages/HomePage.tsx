import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { DotIcon, type DotIconName } from "@/components/home/DotIcon";
import { MarkSeat, drawMark } from "@/components/home/stage";
import { useApp } from "@/contexts/AppContext";
import { useHow } from "@/hooks/use-how";
import { irisApi } from "@/lib/iris-api";
import { openIris } from "@/lib/open-iris";
import { ago } from "@/lib/utils";

function Item({ icon, title, text, end, fresh, onOpen }: { icon: DotIconName; title: string; text: string; end?: string; fresh?: boolean; onOpen?: () => void }) {
  const inside = <><DotIcon name={icon} /><b>{title}</b><em className={fresh ? "new" : undefined}>{end}</em><small>{text}</small></>;
  return onOpen ? <button type="button" className="ih-it" onClick={onOpen}>{inside}</button> : <div className="ih-it">{inside}</div>;
}

const HomePage = () => {
  const { identity, mode } = useApp();
  const navigate = useNavigate();
  const how = useHow();
  const { online, launcher } = how;
  const every = (ms: number) => ({ enabled: online, refetchInterval: ms, staleTime: ms / 2, retry: false });
  const threads = useQuery({ queryKey: ["iris", "threads"], queryFn: irisApi.getThreads, ...every(20_000) });
  const news = useQuery({ queryKey: ["iris", "notifications"], queryFn: () => irisApi.getNotifications(), ...every(30_000) });
  const network = useQuery({ queryKey: ["iris", "network"], queryFn: irisApi.getNetworkStatus, ...every(60_000) });
  // The number comes from the backend's identity: each window origin has its own storage, so a stored copy showed
  // nothing in one window while the Identity page showed the real key.
  const key = useQuery({ queryKey: ["iris", "dilithium", "status"], queryFn: irisApi.getDilithiumStatus, ...every(60_000) });

  const latest = [...(threads.data ?? [])].sort((a, b) => b.updated_at.localeCompare(a.updated_at));
  const waiting = mode === "developer" ? launcher?.pendingWrites ?? 0 : 0;
  const done = news.data?.notifications.find((n) => n.type === "completion");
  const last = waiting || done ? 3 : 4;
  const node = key.data ? (key.data.public_key?.slice(0, 8) ?? "") : identity?.nodeId.slice(0, 8) ?? "";
  const phone = network.data?.tailscale.connected;
  const model = launcher?.thinksWith;
  const wait = "Waits for IRIS";

  return (
    <div className="ih-home">
      <section className="ih-hero">
        <div>
          <h1>{how.say}</h1>
          <p>{how.text}</p>
          <button type="button" className="ih-go" onClick={() => { if (how.mark === "rest") drawMark("hi"); void openIris(mode); }}>Open IRIS</button>
        </div>
        <MarkSeat radius={108} rank={1} className="seat" />
      </section>
      <div className="ih-cols">
        <section className="ih-card">
          <h2>Go on where you stopped{online && latest.length > 0 && <button type="button" onClick={() => void openIris(mode)}>All threads</button>}</h2>
          {!online ? <p>Your threads appear here when IRIS runs.</p>
            : threads.isError ? <p>Your threads could not be read.</p>
            : threads.data && !latest.length ? <p>No threads yet. Open IRIS and say what you need.</p>
            : latest.slice(0, last).map((t) => (
              <Item key={t.id} icon="chat" title={t.title} text={t.last_preview || "No messages yet"} end={ago(t.updated_at)} onOpen={() => void openIris(mode, t.id)} />
            ))}
          {online && waiting > 0 && (
            <Item icon="source" title={`${waiting} change${waiting === 1 ? " waits" : "s wait"} for your review`} text="IRIS wants to change its own code" end="new" fresh onOpen={() => navigate("/source/diff")} />
          )}
          {online && !waiting && done && (
            <Item icon="done" title="IRIS finished a long job" text={`${done.message} · ${done.title.toLowerCase().replace(".0 ", " ")}`} end={ago(done.timestamp)}
              onOpen={() => void openIris(mode, done.link?.startsWith("chat:") ? done.link.split(":")[1] : undefined)} />
          )}
        </section>
        <section className="ih-card">
          <h2>How IRIS is</h2>
          <Item icon="voice" title="Voice" text={!online ? wait : launcher?.wakePhrase ? `Listens for “${launcher.wakePhrase}”` : "Does not listen for wake words"} end={online && launcher ? (launcher.wakePhrase ? "on" : "off") : "–"} />
          <Item icon="model" title="Thinks with" text={!online ? wait : model?.model ?? "Not known yet"} end={model ? (model.local ? "this PC" : "cloud") : "–"} />
          <Item icon="phone" title="Phone" text={!online ? wait : phone ? "The link is ready" : network.data ? "Not connected yet" : "Looking…"} end={online && network.data ? (phone ? "ready" : "set up") : "–"} onOpen={() => navigate("/identity/devices")} />
          <Item icon="identity" title="Identity" text={node || (online ? "None yet" : wait)} end={node ? "yours" : online ? "make one" : "–"} onOpen={() => navigate("/identity")} />
        </section>
      </div>
    </div>
  );
};

export default HomePage;
