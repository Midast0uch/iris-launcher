/**
 * useIRISMode — sync the launcher AppContext mode to the IRISVOICE backend.
 *
 * Calls POST http://127.0.0.1:8090/api/mode whenever the user selects a mode
 * in ModeSelectPage (or any other place setMode() is called).
 *
 * Usage:
 *   import { useIRISMode } from "@/hooks/use-iris-mode";
 *
 *   const { setMode } = useIRISMode();
 *   setMode("developer");  // updates AppContext AND notifies backend
 */

import { useCallback } from "react";
import { useApp, AppMode } from "@/contexts/AppContext";
import { irisApi } from "@/lib/iris-api";

export function useIRISMode() {
  const { mode, setMode: setAppMode } = useApp();

  const setMode = useCallback(
    async (newMode: AppMode) => {
      // 1. Update AppContext immediately (local state)
      setAppMode(newMode);

      // 2. Notify the backend. A cold backend can refuse the first POST; a
      //    swallowed failure left the UI showing Developer while the API gate
      //    stayed Personal. Retry briefly and report the outcome instead.
      if (newMode) {
        let lastError: unknown;
        for (let attempt = 1; attempt <= 3; attempt++) {
          try {
            await irisApi.setMode(newMode);
            console.log(`[IRIS] mode synced to backend: ${newMode}`);
            return;
          } catch (err) {
            lastError = err;
            if (attempt < 3) await new Promise((r) => setTimeout(r, 1000));
          }
        }
        console.error("[IRIS] mode was NOT synced to the backend:", lastError);
        window.dispatchEvent(new CustomEvent("iris-mode-sync-failed", { detail: { mode: newMode } }));
      }
    },
    [setAppMode]
  );

  return { mode, setMode };
}
