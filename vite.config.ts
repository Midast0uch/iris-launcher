import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      // Not installed here; the widget root already has it (no new install).
      "@tauri-apps/plugin-dialog": path.resolve(__dirname, "../node_modules/@tauri-apps/plugin-dialog"),
    },
  },
  // Served under /launcher/ everywhere.
  //
  // A packaged build serves this app from tauri://localhost/launcher/, and in
  // DEV the Next server proxies /launcher/* here (see next.config.mjs). Using
  // the same base for both means the launcher window can load the SAME path in
  // both profiles — which is what lets it be a WebviewUrl::App instead of a
  // WebviewUrl::External. That distinction is the whole point: Tauri treats an
  // External url as a REMOTE origin and gives it no IPC at all, so
  // invoke("launch_widget") was being dropped before it ever reached Rust.
  base: "/launcher/",
  server: {
    port: 8080,
    strictPort: true,
    // The page is served to the launcher window through Next on :3000, so
    // Vite's HMR client would otherwise try to open a socket to :3000 and
    // fail. Point it back at Vite's own port.
    hmr: { protocol: "ws", host: "localhost", clientPort: 8080 },
    // Phase 2: Scope file watchers to Launcher only. Exclude Widget/backend/models
    // to prevent Vite from watching 18GB+ of irrelevant files.
    watch: {
      ignored: [
        "**/node_modules/**",
        "**/.git/**",
        "**/dist/**",
        "**/.next/**",
        "**/backend/**",
        "**/models/**",
        "**/llama.cpp/**",
        "**/llama-cpp-turboquant/**",
        "**/.iris-logs/**",
        "**/.iris-pids/**",
        "**/.iris-worktree/**",
        "**/.mcm/**",
        "**/.venv/**",
        "**/venv/**",
        "**/tests/**",
        "**/e2e/**",
        "**/benchmarks/**",
        "**/research/**",
        "**/specs/**",
        "**/verification/**",
        "**/hooks/**",
        "**/pyinstaller_hooks/**",
        // Exclude the entire project root subdirs that belong to the Widget
        "../app/**",
        "../components/**",
        "../lib/**",
        "../contexts/**",
        "../integrations/**",
        "../stores/**",
        "../styles/**",
        "../public/**",
        "../src-tauri/**",
        "../scripts/**",
        "../docs/**",
      ],
    },
  },
  build: {
    // Build INTO the widget's frontendDist, under launcher/, so the one Tauri
    // app ships both windows from one bundle. main.rs loads this as
    // WebviewUrl::App("launcher/index.html") in BOTH profiles.
    outDir: "../dist/launcher",
    emptyOutDir: true,
  },
});
