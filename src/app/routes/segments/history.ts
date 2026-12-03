export const historyPath = (root: string) => ({
  root,
  label: "История по запросу №:idHistory",
});

export const HISTORY_PATH = historyPath(":idHistory/history");
