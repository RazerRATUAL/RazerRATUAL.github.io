import path from "node:path";
import { execSync } from "node:child_process";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

let sitePushedAt = new Date().toISOString();
try {
  const gitDate = execSync("git log -1 --format=%cI", {
    stdio: ["ignore", "pipe", "ignore"],
  })
    .toString()
    .trim();
  if (gitDate) sitePushedAt = gitDate;
} catch {
  // Fallback to current build ISO timestamp
}

export default defineConfig({
  base: "/",
  define: {
    __SITE_PUSHED_AT__: JSON.stringify(sitePushedAt),
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
