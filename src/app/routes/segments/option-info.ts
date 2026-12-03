import { documentPath } from "./document";

export const optionInfoPath = (root: string) => ({
  root,
  label: "Информация по опции",
  document: documentPath("documents", "Список документов по опции №:idOption"),
});

export const OPTION_INFO_PATH = optionInfoPath(":id/option/:idOption");
