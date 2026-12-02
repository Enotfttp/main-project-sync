import { OPTION_PATH } from "./option";

export const PACKAGE_PATH = {
  root: "packages",
  label: "Пакеты",
  detail: {
    root: "?id=:idPackage",
    label: "Подробная информация по пакету",
    option: OPTION_PATH,
    document: {
      root: ":idPackage/documents",
      label: "Список документов по пакету №:idPackage",
      detail: {
        root: "?id=:idDocument",
        label: "Подробная информация по документу",
        documentUnion: {
          root: ":idDocumentUnion/documentUnions",
          label: "Документы объединённого документа №:idDocumentUnion",
          detail: {
            root: "?id=:idDocument",
            label: "Подробная информация по объединённом документу",
          },
        },
      },
    },
  },
};
