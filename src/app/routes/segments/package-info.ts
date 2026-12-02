export const PACKAGE_INFO_PATH = {
  root: ":id/package/:idPackage",
  label: "Информация по пакету",
  option: {
    root: "options",
    label: "Список опций по пакету №:idPackage",
    detail: {
      root: "?id=:idOption",
      label: "Подробная информация по опции",
      document: {
        root: ":idOption/documents",
        label: "Список документов по опции №:idOption",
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
  },
  document: {
    root: "documents",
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
};
