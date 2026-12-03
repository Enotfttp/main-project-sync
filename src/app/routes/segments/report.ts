import { documentInfoPath } from "./document";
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
  cardIndexControl: reportPath(
    "cardIndexControl",
    "Контроль постановки в картотеку",
  ),
  validationErrorDocuments: reportPath(
    "validationErrorDocuments",
    'Документы в статусе "Ошибка валидации"',
  ),
  createdOrAcceptedDocuments: reportPath(
    "createdOrAcceptedDocuments",
    'Документы в статусе "Создан или Принят"',
  ),
};
