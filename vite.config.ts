import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative base so the bundle works whether deployed to root or a subpath
  base: "./",
});
