import { OPTION_INFO_PATH } from "./option-info";
import { PACKAGE_INFO_PATH } from "./package-info";
import { PERIOD_PATH } from "./period";

export const SCHEDULE_PATH = {
  root: "schedules",
  label: "Графики",
  detail: {
    root: "?id=:id",
    label: "Подробная информация по графику",
    packageInfo: PACKAGE_INFO_PATH,
    optionInfo: OPTION_INFO_PATH,
    period: PERIOD_PATH,
  },
};
