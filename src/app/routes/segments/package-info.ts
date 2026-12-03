import { documentPath } from "./document";
import { optionPath } from "./option";

export const packageInfoPath = (root: string) => ({
  root,
  label: "Информация по пакету",
  option: optionPath("options"),
  document: documentPath(
    "documents",
    "Список документов по пакету №:idPackage",
  ),
});

export const PACKAGE_INFO_PATH = packageInfoPath(":id/package/:idPackage");
