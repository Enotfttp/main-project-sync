export const PERIOD_PATH = {
  root: ":id/periods",
  label: "Список периодов по графику №:id",
  document: {
    root: ":idPeriod/documents",
    label: "Список документов по периоду №:idPeriod",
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
