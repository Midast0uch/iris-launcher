import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Relative time ("5m ago") from an ISO string; "" when it does not parse. */
export function timeAgo(iso: string | null | undefined): string {
  if (!iso) return "";
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return "";
  const s = Math.max(0, Math.round((Date.now() - t) / 1000));
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d ago`;
  return new Date(t).toLocaleDateString();
}

/** The same, as short as in the chat: "now", "5 min", "2 h", "4 d", "Oct 3". */
export function ago(when: string | number | null | undefined): string {
  if (when == null || when === "") return "";
  const t = typeof when === "number" ? when * (when < 1e12 ? 1000 : 1) : new Date(when).getTime();
  if (Number.isNaN(t)) return "";
  const m = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (m < 1) return "now";
  if (m < 60) return `${m} min`;
  if (m < 1440) return `${Math.round(m / 60)} h`;
  if (m < 14 * 1440) return `${Math.round(m / 1440)} d`;
  return new Date(t).toLocaleDateString("en", { month: "short", day: "numeric" });
}
