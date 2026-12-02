export const OPTION_INFO_PATH = {
  root: ":id/option/:idOption",
  label: "Информация по опции",
  document: {
    root: "documents",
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
};
