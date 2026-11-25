import { routesPath } from "@app/routes";

export const reportList = [
  {
    id: "notIncomedMonthsComissions",
    link: routesPath.report.notIncomedMonthsComissions.root,
    label: "Комиссии с ежемесячной оплатой без отнесения на доходы",
  },
  {
    id: "notIncomedAdvancedComissions",
    link: routesPath.report.notIncomedAdvancedComissions.root,
    label: "Авансовые комиссии без отнесения на доходы",
  },
  {
    id: "notIncomedPackageChangeComissions",
    link: routesPath.report.notIncomedPackageChangeComissions.root,
    label: "Комиссии за смену пакета без отнесения на доходы",
  },
  {
    id: "errorComcRequests",
    link: routesPath.report.errorComcRequests.root,
    label: 'Запросы в статусе "Ошибка" с указанием причины',
    isNeedDate: true,
  },
  {
    id: "cardIndexControl",
    link: routesPath.report.cardIndexControl.root,
    label: "Контроль постановки в картотеку",
    isNeedDate: true,
  },
  {
    id: "validationErrorDocuments",
    link: routesPath.report.validationErrorDocuments.root,
    label: 'Документы в статусе "Ошибка валидации"',
    isNeedDate: true,
  },
  {
    id: "createdOrAcceptedDocuments",
    link: routesPath.report.createdOrAcceptedDocuments.root,
    label: 'Документы в статусе "Создан или Принят"',
    isNeedDate: true,
  },
];
