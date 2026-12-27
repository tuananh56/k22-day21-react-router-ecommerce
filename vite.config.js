import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/k22-day21-react-router-ecommerce/",
  plugins: [react(), tailwindcss()],
});
