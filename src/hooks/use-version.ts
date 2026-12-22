import { useEffect, useState } from "react";

/** The version of the desktop app; a plain browser has none. */
export function useVersion(): string {
  const [version, setVersion] = useState("test version");
  useEffect(() => {
    if (!("__TAURI_INTERNALS__" in window)) return;
    import("@tauri-apps/api/app").then((m) => m.getVersion()).then(setVersion).catch((e) => console.warn("[IRIS] version not known:", e));
  }, []);
  return version;
}
