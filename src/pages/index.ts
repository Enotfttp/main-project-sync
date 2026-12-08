import { lazy } from "react";

export const MainPage = lazy(() => import("@pages/main/MainPage"));
export const RequestPage = lazy(() => import("@pages/request/RequestPage"));
export const RequestInfoPage = lazy(
  () => import("@pages/request-info/RequestInfoPage"),
);
export const RequestHistoryPage = lazy(
  () => import("@pages/request-history/RequestHistoryPage"),
);
export const SchedulePage = lazy(() => import("@pages/schedule/SchedulePage"));
export const ScheduleInfoPage = lazy(
  () => import("@pages/schedule-info/ScheduleInfoPage"),
);
export const PackagePage = lazy(() => import("@pages/package/PackagePage"));
export const PackageInfoPage = lazy(
  () => import("@pages/package-info/PackageInfoPage"),
);
export const OptionPage = lazy(() => import("@pages/option/OptionPage"));
export const OptionInfoPage = lazy(
  () => import("@pages/option-info/OptionInfoPage"),
);

export const PeriodPage = lazy(() => import("@pages/period/PeriodPage"));
export const DocumentPage = lazy(() => import("@pages/document/DocumentPage"));
export const DocumentInfoPage = lazy(
  () => import("@pages/document-info/DocumentInfoPage"),
);
export const ReportPage = lazy(() => import("@pages/report/ReportPage"));
export const ReportCardIndexControlPage = lazy(
  () => import("@pages/report-card-index-control/ReportCardIndexControlPage"),
);
export const ReportChartPage = lazy(
  () => import("@pages/report-chart/ReportChartPage"),
);
