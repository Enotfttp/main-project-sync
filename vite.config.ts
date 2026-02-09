import react from "@vitejs/plugin-react";
import path from "path";
import { type ConfigEnv, defineConfig, loadEnv, type UserConfig } from "vite";
import { createHtmlPlugin } from "vite-plugin-html";

// https://vite.dev/config/
export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  const env = loadEnv(mode, process.cwd(), "");
  const stand = env.VITE_APP_STAND || "development";

  return {
    plugins: [
      react(),
      createHtmlPlugin({
        minify: true,
        inject: {
          data: {
            title: "Пакеты услуг",
            mode: mode,
          },
        },
      }),
    ],
    base: "/",
    server: {
      host: true,
      port: 3000,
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
        "@widgets": path.resolve(process.cwd(), "src/widgets"),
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
    define: {
      APP_ENV: JSON.stringify(env.APP_ENV),
      APP_STAND: JSON.stringify(stand),
    },
  };
});
