import { useCallback, useEffect, useRef, useState } from "react";
import { HUES, drawMark, useMarkState } from "@/components/home/stage";
import { Full, Note, Page, Panel, Row, WordFields } from "@/components/home/ui";
import { useApp } from "@/contexts/AppContext";
import { useTheme } from "@/contexts/ThemeContext";
import { irisApi } from "@/lib/iris-api";
import { MarkPlayer } from "@/lib/mark/motion";
import { fitCanvas, paintMark } from "@/lib/mark/paint";

type Flow = "idle" | "generating" | "display" | "verify" | "saving" | "complete" | "import" | "import-verifying";

// apiFetch errors read "409 Conflict: {json}"; show the backend's own words.
function errorText(e: unknown, fallback: string): string {
  if (!(e instanceof Error)) return fallback;
  const i = e.message.indexOf("{");
  if (i >= 0) {
    try { const j = JSON.parse(e.message.slice(i)); if (j?.error || j?.detail) return String(j.error ?? j.detail); } catch { /* not JSON */ }
  }
  return e.message || fallback;
}

const emptyWords = () => Array(12).fill("") as string[];

function Busy({ title, lead }: { title: string; lead: string }) {
  useMarkState("working");
  return <Full title={title} lead={lead} />;
}

/** The forever sign: this identity is kept for good. */
function Forever() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  useEffect(() => {
    const player = new MarkPlayer("rest");
    player.still = true;
    player.draw("forever", Infinity);
    const g = fitCanvas(ref.current!, 150, 96);
    const wide = Math.max(...player.points.map(([x, , r]) => Math.abs(x) + r));
    if (g) paintMark(g, player.points, 75, 48, 71 / wide, { hues: HUES, tint: 1, edge: theme === "light" ? 0.9 : 0 });
  }, [theme]);
  return <canvas ref={ref} style={{ width: 150, height: 96 }} aria-hidden="true" />;
}

const IdentityPage = () => {
  const { identity, setIdentity, clearIdentity, isHydrated } = useApp();
  const [flow, setFlow] = useState<Flow>("idle");
  const [acknowledged, setAcknowledged] = useState(false);
  const [verifyWords, setVerifyWords] = useState(["", "", ""]);
  const [verifyError, setVerifyError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [importWords, setImportWords] = useState(Array(12).fill(""));
  const [importError, setImportError] = useState("");
  const [generatedPhrase, setGeneratedPhrase] = useState<string[]>([]);
  const [, setPublicKey] = useState("");
  const [apiError, setApiError] = useState("");
  const [busy, setBusy] = useState(false);
  const [keySource, setKeySource] = useState("");
  const [memoryKeySource, setMemoryKeySource] = useState("");
  // Active identity: "check" = test the written phrase, "confirm" = warn before
  // replacing. replacing = run the create/restore flows over the active one.
  const [activePanel, setActivePanel] = useState<"none" | "check" | "confirm">("none");
  const [replacing, setReplacing] = useState(false);
  const [checkWords, setCheckWords] = useState(emptyWords());
  const [checkResult, setCheckResult] = useState<"" | "match" | "nomatch">("");
  const [checkError, setCheckError] = useState("");

  const verifyIndices = [3, 8, 12];

  // The backend is the source of truth for whether an identity exists. The
  // phrase and private key are never returned - only the public key, which is
  // safe to display. createdAt is set when an identity is generated or imported
  // and kept in the stored identity; it is never reset on mount. Wait for the
  // stored identity to load first, or it would be overwritten here.
  useEffect(() => {
    if (!isHydrated) return;
    let cancelled = false;
    irisApi.getDilithiumStatus().then((s) => {
      if (cancelled) return;
      if (!s.configured || !s.public_key) {
        // Stale local record: the backend has no key, so drop it.
        if (identity) clearIdentity();
        return;
      }
      setPublicKey(s.public_key);
      setMemoryKeySource(s.key_source);
      setKeySource(s.source === "keyring" ? "OS Keychain" : s.source === "env" ? "Environment variable" : "");
      if (!identity || identity.publicKey !== s.public_key) {
        // Key exists but this launcher never saw it created: creation time unknown.
        setIdentity({ nodeId: s.public_key.slice(0, 16), publicKey: s.public_key, createdAt: "" });
      }
    }).catch((e) => console.error("[IRIS] identity status unavailable:", e));
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHydrated]);

  const handleGenerate = useCallback(async () => {
    setBusy(true); setApiError(""); setFlow("generating");
    try {
      const result = await irisApi.generateDilithium();
      setGeneratedPhrase(result.phrase.split(" "));
      setPublicKey(result.public_key);
      setFlow("display");
    } catch (e) {
      setApiError(errorText(e, "Could not create the identity."));
      setFlow("idle");
    } finally { setBusy(false); }
  }, []);

  // The new phrase is saved only here, after the user proves they wrote it down.
  const handleVerify = async () => {
    const correct = verifyWords[0].toLowerCase().trim() === generatedPhrase[2]
      && verifyWords[1].toLowerCase().trim() === generatedPhrase[7]
      && verifyWords[2].toLowerCase().trim() === generatedPhrase[11];
    if (!correct) { setVerifyError(true); return; }
    setVerifyError(false); setBusy(true); setApiError(""); setFlow("saving");
    try {
      const result = await irisApi.importDilithium(generatedPhrase.join(" "));
      setPublicKey(result.public_key);
      setIdentity({ nodeId: result.public_key.slice(0, 16), publicKey: result.public_key, createdAt: new Date().toISOString() });
      setGeneratedPhrase([]); setReplacing(false);
      setFlow("complete"); drawMark("forever", 3);
    } catch (e) {
      setApiError(errorText(e, "Could not save the identity."));
      setFlow("verify");
    } finally { setBusy(false); }
  };

  const handleCheck = async () => {
    if (!checkWords.every((w) => w.trim().length > 0)) { setCheckError("Please fill in all 12 words."); return; }
    setCheckError(""); setCheckResult(""); setBusy(true);
    try {
      const r = await irisApi.verifyDilithium(checkWords.join(" "));
      setCheckResult(r.matches ? "match" : "nomatch");
    } catch (e) {
      setCheckError(errorText(e, "Could not check that phrase."));
    } finally { setBusy(false); }
  };

  const closePanel = () => { setActivePanel("none"); setCheckWords(emptyWords()); setCheckResult(""); setCheckError(""); };

  const startReplace = () => {
    closePanel(); setReplacing(true); setFlow("idle"); setApiError("");
    setAcknowledged(false); setVerifyWords(["", "", ""]); setImportWords(emptyWords()); setImportError("");
  };

  const cancelReplace = () => {
    setReplacing(false); setFlow("idle"); setGeneratedPhrase([]); setApiError("");
  };

  const memoryBound = memoryKeySource === "dilithium";

  const handleImport = async () => {
    if (!importWords.every((w) => w.trim().length > 0)) { setImportError("Please fill in all 12 words."); return; }
    setImportError(""); setBusy(true); setFlow("import-verifying");
    try {
      const result = await irisApi.importDilithium(importWords.join(" "));
      setPublicKey(result.public_key);
      setIdentity({ nodeId: result.public_key.slice(0, 16), publicKey: result.public_key, createdAt: new Date().toISOString() });
      setReplacing(false);
      setFlow("complete"); drawMark("forever", 3);
    } catch (e) {
      setImportError(errorText(e, "Could not import that phrase."));
      setFlow("import");
    } finally { setBusy(false); }
  };

  const handleCopy = () => {
    if (!identity) return;
    navigator.clipboard.writeText(identity.publicKey)
      .then(() => setCopied(true))
      .catch((e) => { console.error("[IRIS] copy failed:", e); setCopyFailed(true); })
      .finally(() => setTimeout(() => { setCopied(false); setCopyFailed(false); }, 2000));
  };

  const createdDate = identity?.createdAt ? new Date(identity.createdAt) : null;

  const cancel = replacing && <button type="button" className="ih-two" onClick={cancelReplace}>Keep my identity</button>;
  const problem = apiError && <Note kind="bad">{apiError}</Note>;

  if (flow === "generating") return <Busy title="I’m making your identity." lead="This takes a few seconds." />;
  if (flow === "import-verifying") return <Busy title="I’m bringing your identity back." lead="This takes a few seconds." />;
  if (flow === "saving") return <Busy title="I’m saving your identity." lead="It goes into the safe store of this computer." />;

  if (flow === "display") {
    return (
      <Full small title="Write down these 12 words." lead="They are the only way back to your identity. IRIS shows them once and does not keep them.">
        <div className="body">
          <div className="ih-words">{generatedPhrase.map((word, i) => <div key={i}><small>{i + 1}</small>{word}</div>)}</div>
          <div className="ih-acts">
            <button type="button" className="ih-go" onClick={() => { setAcknowledged(true); setFlow("verify"); }}>I have written them down</button>
            {cancel}
          </div>
        </div>
      </Full>
    );
  }

  if (flow === "verify" && acknowledged) {
    return (
      <Full small title="Show me that you have them." lead="Type these three words from your paper.">
        <form className="body" onSubmit={(e) => { e.preventDefault(); if (!verifyWords.some((w) => !w.trim())) void handleVerify(); }}>
          <div className="ih-words" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            {verifyIndices.map((n, i) => (
              <label key={n}>
                <small>Word {n}</small>
                <input value={verifyWords[i]} autoFocus={i === 0} autoComplete="off" spellCheck={false} aria-label={`Word ${n}`}
                  onChange={(e) => { setVerifyWords(verifyWords.map((w, k) => (k === i ? e.target.value : w))); setVerifyError(false); }} />
              </label>
            ))}
          </div>
          {verifyError && <Note kind="bad">These are not the right words. Look at your paper and try again.</Note>}
          {problem}
          <div className="ih-acts">
            <button type="submit" className="ih-go" disabled={busy || verifyWords.some((w) => !w.trim())}>Save my identity</button>
            <button type="button" className="ih-two" onClick={() => setFlow("display")}>Show the words again</button>
            {cancel}
          </div>
        </form>
      </Full>
    );
  }

  if (flow === "import") {
    return (
      <Full small title="Type your 12 words." lead="They bring your identity back on this computer.">
        <form className="body" onSubmit={(e) => { e.preventDefault(); if (!busy) void handleImport(); }}>
          <WordFields words={importWords} onChange={(w) => { setImportWords(w); setImportError(""); }} />
          {importError && <Note kind="bad">{importError}</Note>}
          <div className="ih-acts">
            <button type="submit" className="ih-go" disabled={busy}>Bring it back</button>
            <button type="button" className="ih-two" onClick={() => { setFlow("idle"); setImportWords(emptyWords()); setImportError(""); }}>Back</button>
          </div>
        </form>
      </Full>
    );
  }

  if (flow === "complete") {
    return (
      <Full title="Saved. This one is yours." lead={identity ? <>Your identity is <code>{identity.nodeId.slice(0, 8)}</code>.</> : undefined}>
        <button type="button" className="ih-go" onClick={() => setFlow("idle")}>Go to Identity</button>
      </Full>
    );
  }

  if (!identity || replacing) {
    return (
      <Page title={replacing ? "A new identity" : "You have no identity yet"}
        lead={replacing ? "The one you have stays until the new one is saved." : "IRIS uses an identity to sign what belongs to you. It stays on this computer."} action={cancel}>
        {problem}
        <Panel>
          <Row title="Make a new one" text="IRIS gives you 12 words to write down.">
            <button type="button" className="ih-go" disabled={busy} onClick={() => void handleGenerate()}>Make it</button>
          </Row>
          <Row title="Bring one back" text="From the 12 words that you wrote down before.">
            <button type="button" className="ih-two" onClick={() => setFlow("import")}>Type the words</button>
          </Row>
        </Panel>
      </Page>
    );
  }

  return (
    <Page title="This is you" lead="IRIS uses this identity to sign what belongs to you. It stays on this computer.">
      <div className="ih-who">
        <div>
          <b>{identity.nodeId.slice(0, 8)}</b>
          <p>{createdDate ? `Yours since ${createdDate.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. ` : ""}Protected against quantum computers.</p>
        </div>
        <Forever />
      </div>
      <Panel>
        <Row title="Public key" text="You never type this key. Copy it only to give it to a tool."
          below={showKey && <div className="ih-key">{identity.publicKey}</div>}>
          <button type="button" className="ih-two" onClick={() => setShowKey((v) => !v)}>{showKey ? "Hide" : "Show"}</button>
          <button type="button" className="ih-two" onClick={handleCopy}>{copied ? "Copied" : copyFailed ? "Not copied" : "Copy"}</button>
        </Row>
        <Row title="Recovery phrase" text="Your 12 words bring this identity back on a new computer. IRIS does not keep them, so check your written copy.">
          <button type="button" className="ih-two" aria-expanded={activePanel === "check"} onClick={() => { const open = activePanel === "check"; closePanel(); if (!open) setActivePanel("check"); }}>
            {activePanel === "check" ? "Close" : "Check my phrase"}
          </button>
        </Row>
        {activePanel === "check" && (
          <form className="ih-pad" onSubmit={(e) => { e.preventDefault(); if (!busy) void handleCheck(); }}>
            <WordFields words={checkWords} onChange={(w) => { setCheckWords(w); setCheckResult(""); setCheckError(""); }} />
            {checkResult === "match" && <Note kind="good">These words bring this identity back. Keep them safe.</Note>}
            {checkResult === "nomatch" && <Note kind="bad">These words are right, but they belong to another identity. Look at their order.</Note>}
            {checkError && <Note kind="bad">{checkError}</Note>}
            <div className="ih-acts">
              <button type="submit" className="ih-go" disabled={busy}>{busy ? "Checking…" : "Check"}</button>
              <span style={{ color: "var(--ih-soft)", fontSize: 14 }}>Lost the words? Make a new identity while this one still works.</span>
            </div>
          </form>
        )}
        <Row title="Change identity" text="Make a new one, or bring back another one from its phrase.">
          <button type="button" className="ih-two" aria-expanded={activePanel === "confirm"} onClick={() => { const open = activePanel === "confirm"; closePanel(); if (!open) setActivePanel("confirm"); }}>
            {activePanel === "confirm" ? "Keep this one" : "Change identity"}
          </button>
        </Row>
        {activePanel === "confirm" && (
          <div className="ih-pad">
            {memoryBound && <Note kind="warn">Your memory is locked with this identity. Give your memory a new key first, or IRIS cannot open it. You can still bring back this same identity.</Note>}
            <Note kind="bad">At the end, the new identity takes the place of this one. Only its 12 words can bring this one back. Your memory, settings and projects stay.</Note>
            <div className="ih-acts"><button type="button" className="ih-go" onClick={startReplace}>I understand, go on</button></div>
          </div>
        )}
        <Row title="Details" text={`Dilithium3 (NIST FIPS 204)${keySource ? ` · kept in: ${keySource}` : ""}`}><code>{identity.nodeId}</code></Row>
      </Panel>
    </Page>
  );
};

export default IdentityPage;
