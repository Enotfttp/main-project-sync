const joinRoute = (parentPath: string, segment: string) => {
  if (segment.startsWith("/")) return segment;

  const pathname = parentPath.split("?")[0].replace(/\/$/, "");
  const base = pathname === "/" ? "" : pathname;

  return segment.startsWith("?")
    ? `${base || "/"}${segment}`
    : `${base}/${segment}`;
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

export const routePages = {
  packageInfo: [] as string[],
  optionInfo: [] as string[],
  option: [] as string[],
  period: [] as string[],
  document: [] as string[],
  documentUnion: [] as string[],
  documentInfo: [] as string[],
  history: [] as string[],
  scheduleInfo: [] as string[],
  requestInfo: [] as string[],
};

export const resolveRoutes = <T extends Record<string, unknown>>(
  node: T,
  parentPath = "",
  key = "root",
): ResolvedRoute<T> => {
  const segment = node.root;
  const currentPath =
    typeof segment === "string" ? joinRoute(parentPath, segment) : parentPath;
  const resolved: Record<string, unknown> = { ...node };

  if (typeof segment === "string") {
    resolved.root = currentPath;

    if (!currentPath.includes("?") && key in routePages) {
      routePages[key as keyof typeof routePages].push(currentPath);
    }
  }

  for (const [childKey, value] of Object.entries(node)) {
    if (childKey === "root" || childKey === "label" || !isRouteBranch(value)) {
      continue;
    }

    resolved[childKey] = resolveRoutes(value, currentPath, childKey);
  }

  return resolved as ResolvedRoute<T>;
};
