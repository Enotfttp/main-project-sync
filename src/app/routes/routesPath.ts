import {
  PACKAGE_PATH,
  REPORT_PATH,
  REQUEST_PATH,
  SCHEDULE_PATH,
} from "./segments";
import { resolveRoutes } from "./utils";

export const routesPath = resolveRoutes({
  root: "/",
  label: "Главная страница",
  request: REQUEST_PATH,
  schedule: SCHEDULE_PATH,
  package: PACKAGE_PATH,
  report: REPORT_PATH,
});
