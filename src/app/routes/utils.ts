const pathnameOf = (path: string) => {
  const queryIndex = path.indexOf("?");
  return queryIndex === -1 ? path : path.slice(0, queryIndex);
};

/** Сегмент дописывается к pathname родителя. `?` — query, ведущий `/` — абсолютный путь. */
const joinRoute = (parentPath: string, segment: string) => {
  if (segment.startsWith("/")) return segment;

  const parentPathname = pathnameOf(parentPath);
  const base = parentPathname === "/" ? "" : parentPathname.replace(/\/$/, "");

  if (segment.startsWith("?")) return `${base || "/"}${segment}`;
  return `${base}/${segment}`;
};

type ResolvedRoute<T> = {
  [K in keyof T]: K extends "root"
    ? string
    : T[K] extends Record<string, unknown>
      ? ResolvedRoute<T[K]>
      : T[K];
};

const isRouteBranch = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

export const resolveRoutes = <T extends Record<string, unknown>>(
  node: T,
  parentPath = "",
): ResolvedRoute<T> => {
  const segment = node.root;
  const currentPath =
    typeof segment === "string" ? joinRoute(parentPath, segment) : parentPath;

  const resolved: Record<string, unknown> = { ...node };
  if (typeof segment === "string") resolved.root = currentPath;

  for (const [key, value] of Object.entries(node)) {
    if (key === "root" || key === "label" || !isRouteBranch(value)) continue;
    resolved[key] = resolveRoutes(value, currentPath);
  }

  return resolved as ResolvedRoute<T>;
};
