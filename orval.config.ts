import { execSync } from "child_process";
import fs from "fs";
import { defineConfig } from "orval";

// ─── Настройки ───────────────────────────────────────────────────────────────
// const API_TARGET =
//   "https://ms-comc-service-package-mock.comc-dev1.innodev.local/v3/api-docs?pretty=true"; // URL или локальный путь

const API_TARGET = "./scripts/openapi.json"; // URL или локальный путь
const ORVAL_TAG = process.env.ORVAL_TAG?.trim();

// ─── Утилиты ───────────────────────────────────────────────────────────────

const normalizeFolderName = (tag) =>
  tag
    .toLowerCase()
    .replace(/\//g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/^-+|-+$/g, "");

/** Читает OpenAPI спеку из URL или локального файла */
const readSpec = (target) => {
  if (target.startsWith("http")) {
    console.log(`⬇️  Скачиваем спеку: ${target}`);
    return JSON.parse(execSync(`curl -sf "${target}"`, { encoding: "utf-8" }));
  }
  return JSON.parse(fs.readFileSync(target, "utf-8"));
};

/** Собирает теги из OpenAPI спеки и возвращает конфигурацию вывода по тегам */
const getTagsConfig = (target) => {
  const openapi = readSpec(target);
  const tags = {};

  for (const methods of Object.values(openapi.paths || {})) {
    for (const operation of Object.values(methods || {})) {
      for (const tag of operation.tags || []) {
        if (!tags[tag]) {
          const folder = normalizeFolderName(tag);
          tags[tag] = { output: `./src/entities/${folder}` };
          console.log(`  📁 ${tag} -> ${folder}`);
        }
      }
    }
  }

  console.log(`✅ Найдено тегов: ${Object.keys(tags).length}`);
  return tags;
};

// ─── Конфиг ───────────────────────────────────────────────────────────────

if (ORVAL_TAG) console.log(`🏷️  Фильтр по тегу: ${ORVAL_TAG}`);

export default defineConfig({
  api: {
    input: {
      target: API_TARGET,
      ...(ORVAL_TAG && { filters: { tags: [ORVAL_TAG] } }),
    },
    output: {
      mode: "tags-split",
      target: "./src/entities",
      client: "react-query",
      mock: false,
      prettier: true,
      clean: !ORVAL_TAG,
      override: {
        mutator: {
          path: "./src/shared/api/axiosInstance.ts",
          name: "axiosInstance",
        },
        operationName: (_operation, _route, verb) => {
          const method =
            verb.charAt(0).toUpperCase() + verb.slice(1).toLowerCase();
          let id = _operation.operationId || "unknown";
          // Убираем дублирование метода в начале operationId (postTippRequest → TippRequest)
          if (id.toLowerCase().startsWith(verb.toLowerCase())) {
            id = id.slice(verb.length);
          }
          return `${method}${id.charAt(0).toUpperCase()}${id.slice(1)}`;
        },
        tags: getTagsConfig(API_TARGET),
        query: {
          useQuery: true,
          useMutation: true,
          useInfinite: false,
        },
      },
    },
  },
});
