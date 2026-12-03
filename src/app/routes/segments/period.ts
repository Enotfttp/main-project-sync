import { documentPath } from "./document";

export const periodPath = (
  root: string,
  label: string,
  detailLabel?: string,
) => ({
  root,
  label,
  document: documentPath(
    ":idPeriod/documents",
    "Список документов по периоду №:idPeriod",
    detailLabel,
  ),
});

export const PERIOD_PATH = periodPath(
  ":id/periods",
  "Список периодов по графику №:id",
);
