import { documentPath } from "./document";
import { OPTION_PATH } from "./option";

export const packagePath = (root: string) => ({
  root,
  label: "Пакеты",
  detail: {
    root: "?id=:idPackage",
    label: "Подробная информация по пакету",
    option: OPTION_PATH,
    document: documentPath(
      ":idPackage/documents",
      "Список документов по пакету №:idPackage",
    ),
  },
});

export const PACKAGE_PATH = packagePath("packages");
