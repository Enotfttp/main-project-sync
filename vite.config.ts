import react from "@vitejs/plugin-react";
import path from "path";
import { type ConfigEnv, defineConfig, type UserConfig } from "vite";
import { createHtmlPlugin } from "vite-plugin-html";

const MOCK_PATH =
  "https://ms-comc-service-package-mock.comc-st02.innodev.local";

const proxyOptions = {
  target: MOCK_PATH,
  changeOrigin: true,
  secure: false,
};

const proxy = {
  "/document": proxyOptions,
  "/artemis": proxyOptions,
};

// https://vite.dev/config/
export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  return {
    plugins: [
      react(),
      createHtmlPlugin({
        minify: true,
        inject: {
          data: {
            title: "Мок Сервис",
            mode: mode,
          },
        },
      }),
    ],
    base: "/",
    server: {
      host: true,
      proxy,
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
      extensions: [".tsx", ".ts", ".js"],
    },
    build: {
      sourcemap: true,
      assetsDir: "",
      rollupOptions: {
        output: {
          assetFileNames: "[name]-[hash][extname]",
          chunkFileNames: "[name]-[hash].js",
          entryFileNames: "[name]-[hash].js",
        },
      },
    },
    preview: {
      port: 3001,
      host: false,
    },
  };
});
