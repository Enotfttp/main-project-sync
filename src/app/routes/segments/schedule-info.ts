import { optionInfoPath } from "./option-info";
import { packageInfoPath } from "./package-info";
import { periodPath } from "./period";

export const scheduleInfoPath = (root: string) => ({
  root,
  label: "Информация по графику",
  period: periodPath(
    "periods",
    "Список периодов по графику №:idSchedule",
    "Подробная информация о документе",
  ),
  packageInfo: packageInfoPath("package/:idPackage"),
  optionInfo: optionInfoPath("option/:idOption"),
});

export const SCHEDULE_INFO_PATH = scheduleInfoPath(":id/schedules/:idSchedule");
