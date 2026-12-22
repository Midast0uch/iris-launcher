import type { Config } from "tailwindcss";

// The look lives in src/index.css. Tailwind only resets the browser's own styles and adds its few plain utilities.
export default { content: ["./index.html", "./src/**/*.{ts,tsx}"] } satisfies Config;
