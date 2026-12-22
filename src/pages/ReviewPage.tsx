import { toast } from "sonner";
import { Note, Page, Panel, Row } from "@/components/home/ui";
import { useApproveWrite, usePendingWrites, useRejectWrite } from "@/hooks/use-iris-backend";
import { ago } from "@/lib/utils";

const lineClass = (line: string) =>
  line.startsWith("@@") ? "at" : line.startsWith("+") && !line.startsWith("+++") ? "add" : line.startsWith("-") && !line.startsWith("---") ? "cut" : undefined;

const ReviewPage = () => {
  const { data, isLoading, error } = usePendingWrites();
  const approve = useApproveWrite();
  const reject = useRejectWrite();
  const waiting = data?.writes ?? [];
  const busy = approve.isPending || reject.isPending;

  return (
    <Page title={waiting.length ? `${waiting.length} change${waiting.length === 1 ? " waits" : "s wait"} for you` : "Changes to review"}
      lead="IRIS wants to change its own code here. Nothing is written before you accept it.">
      {error && <Note kind="bad">The changes could not be read. Does IRIS run?</Note>}
      {!error && !waiting.length && <Panel><Row title={isLoading ? "Looking for changes…" : "Nothing waits for you."} text={isLoading ? undefined : "When IRIS wants to change its code, you see it here first."} /></Panel>}
      {waiting.map((w) => (
        <Panel key={w.id}>
          <Row title={<code>{w.path}</code>} text={`${w.description}${w.timestamp ? ` · ${ago(w.timestamp)}` : ""}`}>
            <button type="button" className="ih-two bad" disabled={busy} onClick={() => reject.mutate(w.id, { onError: (e) => toast.error(`It could not be refused: ${(e as Error).message}`) })}>Refuse</button>
            <button type="button" className="ih-go" disabled={busy} onClick={() => approve.mutate(w.id, { onError: (e) => toast.error(`It could not be accepted: ${(e as Error).message}`) })}>Accept</button>
          </Row>
          <pre className="ih-diff">{(w.diff ?? "").split("\n").map((line, i) => <div key={i} className={lineClass(line)}>{line || " "}</div>)}</pre>
        </Panel>
      ))}
    </Page>
  );
};

export default ReviewPage;
