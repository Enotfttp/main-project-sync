#!/usr/bin/env node
/**
 * Скрипт пост-обработки вывода Orval.
 * Разбивает сгенерированный {tag}.ts на FSD-структуру:
 *   - api.ts    (запросы, query keys, query/mutation options, производные типы)
 *   - hooks.ts  (useQuery/useMutation хуки)
 *   - types.ts  (типы из схемы, используемые тегом + ре-экспорт производных типов)
 *   - index.ts  (barrel)
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ENTITIES_DIR = path.resolve(__dirname, "../src/entities");
const SCHEMAS_FILE = path.join(ENTITIES_DIR, "openAPIDefinition.schemas.ts");

// Фильтр по тегу: нормализуем так же, как в orval.config.ts
const ORVAL_TAG = process.env.ORVAL_TAG?.trim();
const TARGET_FOLDER = ORVAL_TAG
  ? ORVAL_TAG.toLowerCase()
      .replace(/\//g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/^-+|-+$/g, "")
  : null;

// ─── Утилиты ─────────────────────────────────────────────────────────────────

/** Проверяет, содержит ли текст идентификатор как целое слово */
const hasWord = (text, word) => new RegExp(`\\b${word}\\b`).test(text);

/**
 * Извлекает блок кода от startLine до конца декларации (по балансу скобок).
 * Возвращает { content, endLine, name }.
 */
function extractBlock(lines, startLine, namePattern) {
  const name = (lines[startLine].match(namePattern) || [])[1] || "unknown";
  const result = [];
  let braces = 0;
  let parens = 0;

  for (let i = startLine; i < lines.length; i++) {
    result.push(lines[i]);
    for (const ch of lines[i]) {
      if (ch === "{") braces++;
      else if (ch === "}") braces--;
      else if (ch === "(") parens++;
      else if (ch === ")") parens--;
    }
    const t = lines[i].trim();
    if (
      result.length > 0 &&
      braces === 0 &&
      parens === 0 &&
      (t.endsWith(";") || t === "}")
    ) {
      return { content: result.join("\n"), endLine: i, name };
    }
  }

  return {
    content: result.join("\n"),
    endLine: startLine + result.length - 1,
    name,
  };
}

/** Формирует строку import/export */
function formatImport(kw, identifiers, source) {
  const ids =
    identifiers.length <= 2
      ? identifiers.join(", ")
      : `\n${identifiers.map((id) => `  ${id},`).join("\n")}\n`;
  return `${kw} { ${ids} } from "${source}";`;
}

// ─── Парсинг схем ────────────────────────────────────────────────────────────

function parseSchemas(content) {
  const lines = content.split("\n");
  const decls = [];
  let i = 0;
  let order = 0;
  let pendingComment = "";

  // Пропускаем заголовок
  while (
    i < lines.length &&
    !lines[i].startsWith("export") &&
    !lines[i].startsWith("//")
  )
    i++;

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (trimmed === "") {
      i++;
      continue;
    }
    if (trimmed.startsWith("//")) {
      pendingComment = lines[i];
      i++;
      continue;
    }

    if (trimmed.startsWith("export ")) {
      const {
        content: body,
        endLine,
        name,
      } = extractBlock(lines, i, /^export\s+(?:interface|type|const)\s+(\w+)/);
      if (name !== "unknown") {
        decls.push({
          name,
          content: pendingComment ? pendingComment + "\n" + body : body,
          order: order++,
        });
      }
      pendingComment = "";
      i = endLine + 1;
    } else {
      i++;
    }
  }

  return decls;
}

/** Разрешает транзитивные зависимости типов */
function resolveTransitiveDeps(directNames, schemaDecls) {
  const allNames = [...new Set(schemaDecls.map((d) => d.name))];
  const declsByName = Map.groupBy(schemaDecls, (d) => d.name);
  const resolved = new Set();
  const queue = [...directNames];

  while (queue.length > 0) {
    const name = queue.shift();
    if (resolved.has(name)) continue;
    resolved.add(name);

    for (const decl of declsByName.get(name) || []) {
      for (const candidate of allNames) {
        if (
          candidate !== name &&
          !resolved.has(candidate) &&
          hasWord(decl.content, candidate)
        ) {
          queue.push(candidate);
        }
      }
    }
  }

  return resolved;
}

// ─── Парсинг тег-файла ──────────────────────────────────────────────────────

function parseImports(lines) {
  const imports = [];
  let i = 0;
  while (i < lines.length && !lines[i].startsWith("import")) i++;

  while (i < lines.length) {
    if (lines[i].trim() === "") {
      i++;
      continue;
    }
    if (!lines[i].startsWith("import")) break;

    let stmt = lines[i];
    while (!(stmt.includes(" from ") && stmt.trimEnd().endsWith(";"))) {
      if (++i >= lines.length) break;
      stmt += "\n" + lines[i];
    }

    imports.push({
      isType: /^import\s+type\b/.test(stmt),
      source: (stmt.match(/from\s+["'](.+?)["']/) || [])[1] || "",
      identifiers: (stmt.match(/\{([^}]+)\}/s) || ["", ""])[1]
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });
    i++;
  }

  return { imports, bodyStart: i };
}

function parseDeclarations(lines, bodyStart) {
  const decls = [];
  let i = bodyStart;
  let pendingComment = "";

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (trimmed === "") {
      i++;
      continue;
    }

    if (trimmed.startsWith("/**")) {
      const start = i;
      while (i < lines.length && !lines[i].trim().endsWith("*/")) i++;
      pendingComment = lines.slice(start, i + 1).join("\n");
      i++;
      continue;
    }

    if (trimmed.startsWith("export ")) {
      const { content, endLine, name } = extractBlock(
        lines,
        i,
        /^export\s+(?:type|const|function)\s+(\w+)/,
      );
      const fullContent = pendingComment
        ? pendingComment + "\n" + content
        : content;
      const isHook =
        name.startsWith("use") &&
        name.length > 3 &&
        name[3] === name[3].toUpperCase();

      decls.push({
        name,
        content: fullContent,
        category: trimmed.startsWith("export type ")
          ? "type"
          : isHook
            ? "hook"
            : "api",
      });

      pendingComment = "";
      i = endLine + 1;
    } else {
      i++;
    }
  }

  return decls;
}

// ─── Сборка импортов ─────────────────────────────────────────────────────────

function collectImports(body, imports, extra = []) {
  const parts = [];

  for (const { isType, source, identifiers } of imports) {
    const used = identifiers.filter((id) => hasWord(body, id));
    if (used.length > 0) {
      parts.push(formatImport(isType ? "import type" : "import", used, source));
    }
  }
  for (const { isType, identifiers, source } of extra) {
    if (identifiers.length > 0) {
      parts.push(
        formatImport(isType ? "import type" : "import", identifiers, source),
      );
    }
  }

  return parts.join("\n\n");
}

// ─── Основная обработка ──────────────────────────────────────────────────────

function processFile(content, schemaDecls) {
  const lines = content.split("\n");

  // Заголовочный комментарий
  const headerEnd = lines.findIndex((l) => l.trim() === "*/");
  const header = lines.slice(0, headerEnd + 1).join("\n");

  const { imports, bodyStart } = parseImports(lines);
  const allDecls = parseDeclarations(lines, bodyStart);

  const apiDecls = allDecls.filter((d) => d.category === "api");
  const typeDecls = allDecls.filter((d) => d.category === "type");

  // Мёрж хуков с одинаковым именем
  const hookMap = new Map();
  for (const d of allDecls.filter((d) => d.category === "hook")) {
    hookMap.has(d.name)
      ? (hookMap.get(d.name).content += "\n" + d.content)
      : hookMap.set(d.name, { ...d });
  }
  const hookDecls = [...hookMap.values()];

  // Типы из схемы, нужные этому тегу
  const schemaImport = imports.find((imp) => imp.source.includes("schemas"));
  const resolvedNames = resolveTransitiveDeps(
    schemaImport ? schemaImport.identifiers : [],
    schemaDecls,
  );
  const neededSchemas = schemaDecls
    .filter((d) => resolvedNames.has(d.name))
    .sort((a, b) => a.order - b.order);

  console.log(
    `   📦 Типы: ${[...new Set(neededSchemas.map((d) => d.name))].join(", ")}`,
  );

  // Подменяем schemas → ./types
  const rewrittenImports = imports.map((imp) =>
    imp.source.includes("schemas") ? { ...imp, source: "./types" } : imp,
  );

  // api.ts
  const apiBlocks = [...apiDecls, ...typeDecls];
  const apiBody = apiBlocks.map((d) => d.content).join("\n\n");
  const apiImports = collectImports(apiBody, rewrittenImports);

  // hooks.ts
  const hooksBody = hookDecls.map((d) => d.content).join("\n\n");
  const usedFromApi = apiBlocks
    .map((d) => d.name)
    .filter((n) => hasWord(hooksBody, n));
  const hooksImports = collectImports(
    hooksBody,
    rewrittenImports,
    usedFromApi.length > 0
      ? [{ isType: false, identifiers: usedFromApi, source: "./api" }]
      : [],
  );

  // types.ts
  const schemaBody = neededSchemas.map((d) => d.content).join("\n\n");
  const derivedNames = typeDecls.map((d) => d.name);
  const typesParts = [header];
  if (schemaBody) typesParts.push("", schemaBody);
  if (derivedNames.length > 0)
    typesParts.push("", formatImport("export type", derivedNames, "./api"));
  typesParts.push("");

  // index.ts
  const indexContent = [
    header,
    `export * from "./types";`,
    `export * from "./api";`,
    `export * from "./hooks";`,
    "",
  ].join("\n");

  return {
    api: [header, "", apiImports, "", apiBody, ""].join("\n"),
    hooks: [header, "", hooksImports, "", hooksBody, ""].join("\n"),
    types: typesParts.join("\n"),
    index: indexContent,
  };
}

// ─── Main ────────────────────────────────────────────────────────────────────

function main() {
  console.log("🔄 Разбиваем вывод Orval в FSD-структуру...\n");

  let schemaDecls = [];
  if (fs.existsSync(SCHEMAS_FILE)) {
    schemaDecls = parseSchemas(fs.readFileSync(SCHEMAS_FILE, "utf-8"));
    console.log(
      `📋 Схемы: ${[...new Set(schemaDecls.map((d) => d.name))].join(", ")}\n`,
    );
  }

  for (const entry of fs.readdirSync(ENTITIES_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (TARGET_FOLDER && entry.name !== TARGET_FOLDER) continue;

    const dirPath = path.join(ENTITIES_DIR, entry.name);
    const generatedFile = path.join(dirPath, `${entry.name}.ts`);
    if (!fs.existsSync(generatedFile)) continue;

    console.log(`📁 ${entry.name}`);
    try {
      const result = processFile(
        fs.readFileSync(generatedFile, "utf-8"),
        schemaDecls,
      );
      for (const [name, content] of Object.entries(result)) {
        fs.writeFileSync(path.join(dirPath, `${name}.ts`), content);
      }
      fs.unlinkSync(generatedFile);
      console.log("   ✅ → api.ts, hooks.ts, types.ts, index.ts\n");
    } catch (err) {
      console.error(`   ❌ ${err.message}\n`);
    }
  }

  if (fs.existsSync(SCHEMAS_FILE)) {
    fs.unlinkSync(SCHEMAS_FILE);
    console.log("🗑️  Удалён openAPIDefinition.schemas.ts\n");
  }

  console.log("✨ Готово!");
}

main();
