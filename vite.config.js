import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/studio-hatch-dashboard/" : "/",
  plugins: [react()],
  server: { port: 5190 },
}));
