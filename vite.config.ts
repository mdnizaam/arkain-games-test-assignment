/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { configDefaults } from "vitest/config"; // ✅ Important for test config type support

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom", // ✅ required for document/window
    setupFiles: "./src/setupTests.ts",
    exclude: [...configDefaults.exclude], // optional, keeps default exclusions
  },
});
