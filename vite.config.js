import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

const BASE = "/Portfolio/";

// The existing ./assets folder is kept in place (never moved). This plugin serves
// it in dev and copies it into dist/assets on build, next to public/assets.
function legacyAssets() {
  const root = path.resolve("assets");
  return {
    name: "legacy-assets",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = decodeURIComponent((req.url || "").split("?")[0]);
        if (!url.startsWith(BASE + "assets/")) return next();
        const file = path.join(root, url.slice((BASE + "assets/").length));
        if (file.startsWith(root) && fs.existsSync(file) && fs.statSync(file).isFile()) {
          fs.createReadStream(file).pipe(res);
        } else next();
      });
    },
    closeBundle() {
      fs.cpSync(root, path.resolve("dist/assets"), { recursive: true });
    },
  };
}

export default defineConfig({
  base: BASE,
  plugins: [react(), legacyAssets()],
});
