import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite configuration for Boni Yamin's portfolio
export default defineConfig({
  plugins: [react()],
  base: "/portfolio/",
});
