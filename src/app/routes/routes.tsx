import { routesPath } from "./routesPath";
import { NotFoundPage } from "@app/errorBoundary/NotFoundPage";
import { RouterErrorBoundary } from "@app/errorBoundary/RouterErrorBoundary";
import { useSyncFiltersWithRoute } from "@features/dynamic-filters";
import {
  DocumentInfoPage,
  DocumentPage,
  MainPage,
  OptionInfoPage,
  OptionPage,
  PackageInfoPage,
  PackagePage,
  PeriodPage,
  ReportChartPage,
  ReportPage,
  RequestHistoryPage,
  RequestPage,
  ScheduleInfoPage,
  SchedulePage,
} from "@pages/index";
import { Loader } from "@shared/ui";
import { ComponentType, LazyExoticComponent, Suspense } from "react";
import { Outlet, RouteObject } from "react-router-dom";

const withSuspense = (Component: LazyExoticComponent<ComponentType>) => (
  <Suspense fallback={<Loader />}>
    <Component />
  </Suspense>
);

const page = (
  path: string,
  Page: LazyExoticComponent<ComponentType>,
): RouteObject => ({
  path,
  element: withSuspense(Page),
});

const PackageInfoPages = [
  routesPath.request.detail.packageInfo.root,
  routesPath.request.detail.scheduleInfo.packageInfo.root,
  routesPath.schedule.detail.packageInfo.root,
].map((path) => page(path, PackageInfoPage));

const OptionInfoPages = [
  routesPath.request.detail.optionInfo.root,
  routesPath.request.detail.scheduleInfo.optionInfo.root,
  routesPath.schedule.detail.optionInfo.root,
].map((path) => page(path, OptionInfoPage));

const OptionPages = [
  routesPath.request.detail.packageInfo.option.root,
  routesPath.request.detail.scheduleInfo.packageInfo.option.root,
  routesPath.schedule.detail.packageInfo.option.root,
  routesPath.package.detail.option.root,
].map((path) => page(path, OptionPage));

const PeriodPages = [
  routesPath.request.detail.scheduleInfo.period.root,
  routesPath.schedule.detail.period.root,
].map((path) => page(path, PeriodPage));

const DocumentPages = [
  routesPath.request.detail.scheduleInfo.period.document.root,
  routesPath.request.detail.scheduleInfo.packageInfo.document.root,
  routesPath.request.detail.scheduleInfo.packageInfo.option.detail.document
    .root,
  routesPath.request.detail.scheduleInfo.optionInfo.document.root,
  routesPath.request.detail.packageInfo.option.detail.document.root,
  routesPath.request.detail.packageInfo.document.root,
  routesPath.request.detail.optionInfo.document.root,
  routesPath.schedule.detail.period.document.root,
  routesPath.schedule.detail.packageInfo.option.detail.document.root,
  routesPath.schedule.detail.packageInfo.document.root,
  routesPath.schedule.detail.optionInfo.document.root,
  routesPath.package.detail.option.detail.document.root,
  routesPath.package.detail.document.root,
  routesPath.request.detail.scheduleInfo.period.document.detail.documentUnion
    .root,
  routesPath.request.detail.scheduleInfo.packageInfo.document.detail
    .documentUnion.root,
  routesPath.request.detail.scheduleInfo.packageInfo.option.detail.document
    .detail.documentUnion.root,
  routesPath.request.detail.scheduleInfo.optionInfo.document.detail
    .documentUnion.root,
  routesPath.request.detail.packageInfo.option.detail.document.detail
    .documentUnion.root,
  routesPath.request.detail.packageInfo.document.detail.documentUnion.root,
  routesPath.request.detail.optionInfo.document.detail.documentUnion.root,
  routesPath.schedule.detail.packageInfo.option.detail.document.detail
    .documentUnion.root,
  routesPath.schedule.detail.packageInfo.document.detail.documentUnion.root,
  routesPath.schedule.detail.optionInfo.document.detail.documentUnion.root,
  routesPath.schedule.detail.period.document.detail.documentUnion.root,
  routesPath.package.detail.option.detail.document.detail.documentUnion.root,
  routesPath.package.detail.document.detail.documentUnion.root,
].map((path) => page(path, DocumentPage));

const DocumentInfoPages = [
  routesPath.report.notIncomedMonthsComissions.documentInfo.root,
  routesPath.report.notIncomedAdvancedComissions.documentInfo.root,
  routesPath.report.notIncomedPackageChangeComissions.documentInfo.root,
  routesPath.report.errorComcRequests.documentInfo.root,
  routesPath.report.cardIndexControl.documentInfo.root,
  routesPath.report.validationErrorDocuments.documentInfo.root,
  routesPath.report.createdOrAcceptedDocuments.documentInfo.root,
].map((path) => page(path, DocumentInfoPage));

const ReportPages = [
  routesPath.report.notIncomedMonthsComissions.root,
  routesPath.report.notIncomedAdvancedComissions.root,
  routesPath.report.notIncomedPackageChangeComissions.root,
  routesPath.report.errorComcRequests.root,
  routesPath.report.cardIndexControl.root,
  routesPath.report.validationErrorDocuments.root,
  routesPath.report.createdOrAcceptedDocuments.root,
].map((path) => page(path, ReportPage));

const RootLayout = () => {
  useSyncFiltersWithRoute();
  return <Outlet />;
};

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouterErrorBoundary />,
    children: [
      ...PackageInfoPages,
      ...OptionInfoPages,
      ...OptionPages,
      ...PeriodPages,
      ...DocumentPages,
      ...DocumentInfoPages,
      ...ReportPages,
      {
        path: routesPath.root,
        element: withSuspense(MainPage),
      },
      {
        path: routesPath.request.root,
        element: withSuspense(RequestPage),
      },
      {
        path: routesPath.request.detail.history.root,
        element: withSuspense(RequestHistoryPage),
      },
      {
        path: routesPath.schedule.root,
        element: withSuspense(SchedulePage),
      },
      {
        path: routesPath.request.detail.scheduleInfo.root,
        element: withSuspense(ScheduleInfoPage),
      },
      {
        path: routesPath.package.root,
        element: withSuspense(PackagePage),
      },
      {
        path: routesPath.report.root,
        element: withSuspense(ReportChartPage),
      },
    ],
  },

  {
    path: "*",
    element: <NotFoundPage />,
    errorElement: <RouterErrorBoundary />,
  },
];
