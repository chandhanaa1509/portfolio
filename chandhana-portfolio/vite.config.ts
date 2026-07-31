import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// IMPORTANT (GitHub Pages):
// - If you deploy to  https://<username>.github.io  (a repo literally named
//   "<username>.github.io"), keep base as "/".
// - If you deploy to  https://<username>.github.io/<repo-name>  (any other
//   repo name), change base below to "/<repo-name>/".
// See README.md -> "Deploying to GitHub Pages" for the full walkthrough.
export default defineConfig({
  plugins: [react()],
  base: "/",
});
