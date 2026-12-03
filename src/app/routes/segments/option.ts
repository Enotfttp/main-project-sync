import { documentPath } from "./document";

export const optionPath = (root: string) => ({
  root,
  label: "Список опций по пакету №:idPackage",
  detail: {
    root: "?id=:idOption",
    label: "Подробная информация по опции",
    document: documentPath(
      ":idOption/documents",
      "Список документов по опции №:idOption",
    ),
  },
});

export const OPTION_PATH = optionPath(":idPackage/options");
