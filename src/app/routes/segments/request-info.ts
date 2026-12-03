import { HISTORY_PATH } from "./history";
import { OPTION_INFO_PATH } from "./option-info";
import { PACKAGE_INFO_PATH } from "./package-info";
import { SCHEDULE_INFO_PATH } from "./schedule-info";

export const requestInfoPath = (root: string) => ({
  root,
  label: "Информация по запросу",
  history: HISTORY_PATH,
  scheduleInfo: SCHEDULE_INFO_PATH,
  optionInfo: OPTION_INFO_PATH,
  packageInfo: PACKAGE_INFO_PATH,
});

export const REQUEST_INFO_PATH = requestInfoPath("requests/:idRequest");
