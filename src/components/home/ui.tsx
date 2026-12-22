import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { MarkSeat } from "./stage";

/** One page beside the side bar. */
export function Page({ title, lead, action, children }: { title: string; lead?: ReactNode; action?: ReactNode; children?: ReactNode }) {
  return (
    <div className="ih-in">
      <div className="ih-title"><h1>{title}</h1>{action}</div>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  );
}

/** Each tab is a real route, so it survives a reload. */
export function Tabs({ tabs }: { tabs: { label: string; to: string; end?: boolean }[] }) {
  return <nav className="ih-tabs">{tabs.map((t) => <NavLink key={t.to} to={t.to} end={t.end}>{t.label}</NavLink>)}</nav>;
}

/** Rows in one flat panel. */
export const Panel = ({ children, label, choice }: { children: ReactNode; label?: string; choice?: boolean }) => (
  <div className="ih-set" role={choice ? "radiogroup" : undefined} aria-label={label}>{children}</div>
);
export function Row({ title, text, children, below }: { title: ReactNode; text?: ReactNode; children?: ReactNode; below?: ReactNode }) {
  return (
    <div className="ih-row">
      <div><b>{title}</b>{text && <p>{text}</p>}{below}</div>
      {children && <div className="end">{children}</div>}
    </div>
  );
}
export function Pick({ on, title, text, busy, onPick }: { on: boolean; title: string; text?: string; busy?: boolean; onPick: () => void }) {
  return (
    <button type="button" className="ih-row pick" role="radio" aria-checked={on} disabled={busy} onClick={onPick}>
      <i /><div><b>{title}</b>{text && <p>{text}</p>}</div>
    </button>
  );
}

export const Note = ({ kind, children }: { kind: "bad" | "good" | "warn"; children: ReactNode }) => (
  <p className={`ih-note ${kind}`} role={kind === "good" ? "status" : "alert"}>{children}</p>
);

/** A full screen with the large mark: the first start, and making or restoring an identity. */
export function Full({ title, lead, small, children }: { title: string; lead?: ReactNode; small?: boolean; children?: ReactNode }) {
  return (
    <section className={`ih-full${small ? " small" : ""}`}>
      <MarkSeat radius={small ? 76 : 112} rank={2} className="seat" />
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </section>
  );
}

/** The twelve words of a recovery phrase, to type in. */
export function WordFields({ words, onChange }: { words: string[]; onChange: (words: string[]) => void }) {
  return (
    <div className="ih-words">
      {words.map((word, i) => (
        <label key={i}>
          <small>{i + 1}</small>
          <input value={word} autoComplete="off" spellCheck={false} aria-label={`Word ${i + 1}`}
            onChange={(e) => onChange(words.map((w, k) => (k === i ? e.target.value.toLowerCase().replace(/[^a-z]/g, "") : w)))} />
        </label>
      ))}
    </div>
  );
}
