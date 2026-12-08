import { documentInfoPath } from "./document";
import { OPTION_INFO_PATH } from "./option-info";
import { PACKAGE_INFO_PATH } from "./package-info";
import { PERIOD_PATH } from "./period";
import { REQUEST_INFO_PATH } from "./request-info";
import { SCHEDULE_INFO_PATH } from "./schedule-info";

const reportPath = (root: string, label: string) => ({
  root,
  label,
  documentInfo: documentInfoPath(":idDocument"),
  scheduleInfo: SCHEDULE_INFO_PATH,
  requestInfo: REQUEST_INFO_PATH,
});

export const REPORT_PATH = {
  root: "reports",
  label: "Отчёты",
  notIncomedMonthsComissions: reportPath(
    "notIncomedMonthsComissions",
    "Комиссии с ежемесячной оплатой без отнесения на доходы",
  ),
  notIncomedAdvancedComissions: reportPath(
    "notIncomedAdvancedComissions",
    "Авансовые комиссии без отнесения на доходы",
  ),
  notIncomedPackageChangeComissions: reportPath(
    "notIncomedPackageChangeComissions",
    "Комиссии за смену пакета без отнесения на доходы",
  ),
  errorComcRequests: reportPath(
    "errorComcRequests",
    'Запросы в статусе "Ошибка" с указанием причины',
  ),
  cardIndexControl: {
    root: "cardIndexControl",
    label: "Контроль постановки в картотеку",
    detail: {
      root: "?id=:id",
      label: "Подробная информация по графику",
      packageInfo: PACKAGE_INFO_PATH,
      optionInfo: OPTION_INFO_PATH,
      period: PERIOD_PATH,
    },
  },
  validationErrorDocuments: reportPath(
    "validationErrorDocuments",
    'Документы в статусе "Ошибка валидации"',
  ),
  createdOrAcceptedDocuments: reportPath(
    "createdOrAcceptedDocuments",
    'Документы в статусе "Создан или Принят"',
  ),
};
