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
  // Base path: "/" for dev (Vite serves at root), "/launcher/" for Tauri builds.
  // The base: "/launcher/" was confusing React Router's BrowserRouter in dev mode.
  base: "/",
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
    outDir: "dist",
    emptyOutDir: true,
  },
});
