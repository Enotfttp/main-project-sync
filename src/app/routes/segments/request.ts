import { HISTORY_PATH } from "./history";
import { OPTION_INFO_PATH } from "./option-info";
import { PACKAGE_INFO_PATH } from "./package-info";
import { SCHEDULE_INFO_PATH } from "./schedule-info";

export const REQUEST_PATH = {
  root: "requests",
  label: "Запросы",
  detail: {
    root: "?id=:id",
    label: "Подробная информация о запросе",
    history: HISTORY_PATH,
    scheduleInfo: SCHEDULE_INFO_PATH,
    packageInfo: PACKAGE_INFO_PATH,
    optionInfo: OPTION_INFO_PATH,
  },
};
