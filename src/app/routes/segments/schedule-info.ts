import { OPTION_INFO_PATH } from "./option-info";
import { PACKAGE_INFO_PATH } from "./package-info";

export const SCHEDULE_INFO_PATH = {
  root: ":id/schedules/:idSchedule",
  label: "Информация по графику",
  period: {
    root: "periods",
    label: "Список периодов по графику №:idSchedule",
    document: {
      root: ":idPeriod/documents",
      label: "Список документов по периоду №:idPeriod",
      detail: {
        root: "?id=:idDocument",
        label: "Подробная информация о документе",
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
  packageInfo: PACKAGE_INFO_PATH,
  optionInfo: OPTION_INFO_PATH,
};
