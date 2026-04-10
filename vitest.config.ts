import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./test/setup.ts"],
    include: ["test/**/*.test.{ts,tsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "text-summary"],
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "src/**/*.styled.ts",
        "src/entities/**/types.ts",
        "src/vite-env.d.ts",
        "src/**/*.stories.tsx",
        "**/__snapshots__/**",
        "src/index.tsx",
        "**/*.types.ts",
        "src/shared/types/**",
        "src/shared/api/error.ts",
      ],
    },
  },
  resolve: {
    alias: {
      "@app": path.resolve(process.cwd(), "src/app"),
      "@pages": path.resolve(process.cwd(), "src/pages"),
      "@features": path.resolve(process.cwd(), "src/features"),
      "@entities": path.resolve(process.cwd(), "src/entities"),
      "@shared": path.resolve(process.cwd(), "src/shared"),
      "@widgets": path.resolve(process.cwd(), "src/widgets"),
      "@layouts": path.resolve(process.cwd(), "src/layouts"),
    },
  },
});
