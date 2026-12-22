import { toast } from "sonner";

const inTauri = () => "__TAURI_INTERNALS__" in window;

/**
 * Bring the IRIS window forward, at one conversation when it is named.
 *
 * That window is a WINDOW of this same Tauri app, so this is an IPC call. `window.open` did nothing at all inside the
 * launcher window: Tauri intercepts it. Only in a plain browser a tab is the one thing that can work.
 */
export async function openIris(mode: string | null, conversationId?: string): Promise<void> {
  if (!inTauri()) {
    const url = new URL(import.meta.env.VITE_IRIS_APP_URL || "http://localhost:3000");
    if (mode) url.searchParams.set("mode", mode);
    if (conversationId) url.searchParams.set("thread", conversationId);
    window.open(url.toString(), "_blank");
    return;
  }
  try {
    const { invoke } = await import("@tauri-apps/api/core");
    await invoke("launch_widget");
    if (conversationId) {
      const { emitTo } = await import("@tauri-apps/api/event");
      await emitTo("main", "iris-open-conversation", { conversationId });
    }
  } catch (err) {
    console.error("[IRIS] could not open the IRIS window:", err);
    toast.error(`Could not open IRIS: ${String(err)}`);
  }
}
