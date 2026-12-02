import {
  HISTORY_PATH,
  OPTION_INFO_PATH,
  PACKAGE_INFO_PATH,
  PACKAGE_PATH,
  PERIOD_PATH,
  REPORT_PATH,
  SCHEDULE_INFO_PATH,
} from "./segments";
import { resolveRoutes } from "./utils";

export const routesPath = resolveRoutes({
  root: "/",
  label: "Главная страница",
  request: {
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
  },
  schedule: {
    root: "schedules",
    label: "Графики",
    detail: {
      root: "?id=:id",
      label: "Подробная информация по графику",
      packageInfo: PACKAGE_INFO_PATH,
      optionInfo: OPTION_INFO_PATH,
      period: PERIOD_PATH,
    },
  },
  package: PACKAGE_PATH,
  report: REPORT_PATH,
});
