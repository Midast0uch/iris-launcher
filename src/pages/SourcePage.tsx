import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Note, Page, Panel, Row } from "@/components/home/ui";
import { useCommitAll, useGitLog, useGitStatus, usePendingWrites, useWorktreeStatus } from "@/hooks/use-iris-backend";
import { irisApi } from "@/lib/iris-api";
import { ago } from "@/lib/utils";

const KIND: Record<string, string> = { M: "changed", A: "new", D: "deleted", R: "renamed", "??": "new", "?": "new" };
const FilesList = ({ files }: { files: { status: string; path: string }[] }) => (
  <>{files.map((f) => <Row key={f.path} title={<code>{f.path}</code>}>{KIND[f.status.trim()] ?? f.status}</Row>)}</>
);

/** IRIS's own code: what changed, and a way to save it. */
const SourcePage = () => {
  const navigate = useNavigate();
  const status = useGitStatus();
  const log = useGitLog(10);
  const worktree = useWorktreeStatus().data;
  const waiting = usePendingWrites().data?.writes.length ?? 0;
  const source = useQuery({ queryKey: ["iris", "source"], queryFn: irisApi.getSourceInfo, retry: false, refetchInterval: 30_000 }).data;
  const save = useCommitAll();
  const [message, setMessage] = useState("");

  const git = status.data && !status.data.error ? status.data : null;
  const files = Array.isArray(git?.files) ? git.files : [];
  const saveAll = () => save.mutate(message.trim() || "user: manual commit from iris-launcher", { onSuccess: () => setMessage("") });

  return (
    <Page title="The code of IRIS" lead="In Developer mode IRIS may change this code. Each change is saved as a step that you can take back.">
      {(status.error || status.data?.error) && <Note kind="bad">The state of the code could not be read. Does IRIS run?</Note>}
      {status.isLoading && <Panel><Row title="Reading the code…" /></Panel>}
      {git && (
        <Panel>
          {waiting > 0 && (
            <Row title={`${waiting} change${waiting === 1 ? " waits" : "s wait"} for you`} text="IRIS wants to write to its own code.">
              <button type="button" className="ih-go" onClick={() => navigate("/source/diff")}>Review</button>
            </Row>
          )}
          <Row title="Branch" text={git.clean ? "Everything is saved." : `${files.length} file${files.length === 1 ? " is" : "s are"} not saved yet.`}><code>{git.branch || "–"}</code></Row>
          <Row title="Last save" text={git.lastCommitMessage || "–"}>{ago(git.lastCommitTime)}</Row>
          {source && <Row title="Folder" text={source.is_backend_repo ? "The copy of IRIS that runs now" : source.repo ?? "A copy of its own, for IRIS to work in"}><code>{source.path}</code></Row>}
          {worktree?.exists && <Row title="Safe copy" text={worktree.worktree_path ?? "IRIS works in a copy, not in the code that runs."}>{worktree.branch && <code>{worktree.branch}</code>}</Row>}
        </Panel>
      )}
      {files.length > 0 && (
        <>
          <h2>Not saved yet</h2>
          <Panel>
            <form className="ih-pad ih-acts" style={{ margin: 0, flexWrap: "nowrap" }} onSubmit={(e) => { e.preventDefault(); if (!save.isPending) saveAll(); }}>
              <input className="ih-field" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What changed? (you can leave this empty)" aria-label="What changed?" />
              <button type="submit" className="ih-go" disabled={save.isPending} style={{ whiteSpace: "nowrap" }}>{save.isPending ? "Saving…" : "Save all"}</button>
            </form>
            {save.isError && <div className="ih-pad"><Note kind="bad">It was not saved: {(save.error as Error).message}</Note></div>}
            <FilesList files={files} />
          </Panel>
        </>
      )}
      {worktree?.exists && worktree.uncommitted_files.length > 0 && (<><h2>Not saved in the safe copy</h2><Panel><FilesList files={worktree.uncommitted_files} /></Panel></>)}
      <h2>Saved before</h2>
      <Panel>
        {(log.data?.commits ?? []).map((c) => <Row key={c.hash} title={c.message} text={<code>{c.hash}</code>}>{ago(c.time) || c.date}</Row>)}
        {!log.data?.commits?.length && <Row title={log.isLoading ? "Reading…" : "Nothing found."} />}
      </Panel>
    </Page>
  );
};

export default SourcePage;
