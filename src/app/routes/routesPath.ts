import {
  HISTORY_PATH,
  OPTION_INFO_PATH,
  PACKAGE_INFO_PATH,
  PACKAGE_PATH,
  PERIOD_PATH,
  REQUEST_INFO_PATH,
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
  report: {
    root: "reports",
    label: "Отчёты",
    notIncomedMonthsComissions: {
      root: "notIncomedMonthsComissions",
      label: "Комиссии с ежемесячной оплатой без отнесения на доходы",
      documentInfo: {
        root: ":idDocument",
        label: "Информация по документу",
      },
      scheduleInfo: SCHEDULE_INFO_PATH,
      requestInfo: REQUEST_INFO_PATH,
    },
    notIncomedAdvancedComissions: {
      root: "notIncomedAdvancedComissions",
      label: "Авансовые комиссии без отнесения на доходы",
      documentInfo: {
        root: ":idDocument",
        label: "Информация по документу",
      },
      scheduleInfo: SCHEDULE_INFO_PATH,
      requestInfo: REQUEST_INFO_PATH,
    },
    notIncomedPackageChangeComissions: {
      root: "notIncomedPackageChangeComissions",
      label: "Комиссии за смену пакета без отнесения на доходы",
      documentInfo: {
        root: ":idDocument",
        label: "Информация по документу",
      },
      scheduleInfo: SCHEDULE_INFO_PATH,
      requestInfo: REQUEST_INFO_PATH,
    },
    errorComcRequests: {
      root: "errorComcRequests",
      label: 'Запросы в статусе "Ошибка" с указанием причины',
      documentInfo: {
        root: ":idDocument",
        label: "Информация по документу",
      },
      scheduleInfo: SCHEDULE_INFO_PATH,
      requestInfo: REQUEST_INFO_PATH,
    },
    cardIndexControl: {
      root: "cardIndexControl",
      label: "Контроль постановки в картотеку",
      documentInfo: {
        root: ":idDocument",
        label: "Информация по документу",
      },
      scheduleInfo: SCHEDULE_INFO_PATH,
      requestInfo: REQUEST_INFO_PATH,
    },
    validationErrorDocuments: {
      root: "validationErrorDocuments",
      label: 'Документы в статусе "Ошибка валидации"',
      documentInfo: {
        root: ":idDocument",
        label: "Информация по документу",
      },
      scheduleInfo: SCHEDULE_INFO_PATH,
      requestInfo: REQUEST_INFO_PATH,
    },
    createdOrAcceptedDocuments: {
      root: "createdOrAcceptedDocuments",
      label: 'Документы в статусе "Создан или Принят"',
      documentInfo: {
        root: ":idDocument",
        label: "Информация по документу",
      },
      scheduleInfo: SCHEDULE_INFO_PATH,
      requestInfo: REQUEST_INFO_PATH,
    },
  },
});
