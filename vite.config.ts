import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Relative base. A packaged build serves this app from
  // tauri://localhost/launcher/index.html, so absolute asset paths would look
  // for /assets/* at the bundle root and 404. Relative paths resolve under
  // /launcher/ in the bundle and still work from the dev server at :8080.
  base: "./",
  server: {
    port: 8080,
    strictPort: true,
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
    // app ships both windows from one bundle. main.rs loads this in release as
    // WebviewUrl::App("launcher/index.html").
    outDir: "../dist/launcher",
    emptyOutDir: true,
  },
});
