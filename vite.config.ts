import react from "@vitejs/plugin-react";
import path from "path";
import { type ConfigEnv, defineConfig, type UserConfig } from "vite";
import { createHtmlPlugin } from "vite-plugin-html";

/** Цели прокси по стендам. Путь /api-{stand} пробрасывается на соответствующий мок. */
const MOCK_PROXY_TARGETS: Record<string, string> = {
  dev1: "https://ms-comc-service-package-mock.comc-dev1.innodev.local",
  dev2: "https://ms-comc-service-package-mock.comc-dev2.innodev.local",
  st01: "https://ms-comc-service-package-mock.comc-st01.innodev.local",
  st02: "https://ms-comc-service-package-mock.comc-st02.innodev.local",
  ift1: "https://ms-comc-service-package-mock.comc-ift1.test.vtb.ru",
};

function buildProxyByStand(): Record<string, object> {
  return Object.fromEntries(
    Object.entries(MOCK_PROXY_TARGETS).map(([stand, target]) => [
      `/api-${stand}`,
      {
        target,
        changeOrigin: true,
        secure: false,
        rewrite: (path: string) =>
          path.replace(new RegExp(`^/api-${stand}`), "") || "/",
      },
    ]),
  );
}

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
      proxy: buildProxyByStand(),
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
