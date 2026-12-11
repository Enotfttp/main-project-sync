const documentUnion = {
  root: ":idDocumentUnion/documentUnions",
  label: "Документы объединённого документа №:idDocumentUnion",
  detail: {
    root: "?id=:idDocument",
    label: "Подробная информация по объединённом документу",
  },
};

export const documentPath = (
  root: string,
  label: string,
  detailLabel = "Подробная информация по документу",
) => ({
  root,
  label,
  detail: {
    root: "?id=:idDocument",
    label: detailLabel,
    documentUnion,
  },
});

export const documentInfoPath = (root: string) => ({
  root,
  label: "Информация по документу",
  documentUnion,
});
