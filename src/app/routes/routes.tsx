import { routesPath } from "./routesPath";
import { routePages } from "./utils";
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
  ReportCardIndexControlPage,
  ReportChartPage,
  ReportPage,
  RequestHistoryPage,
  RequestInfoPage,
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

const PackageInfoPages = routePages.packageInfo.map((path) =>
  page(path, PackageInfoPage),
);
const OptionInfoPages = routePages.optionInfo.map((path) =>
  page(path, OptionInfoPage),
);
const OptionPages = routePages.option.map((path) => page(path, OptionPage));
const PeriodPages = routePages.period.map((path) => page(path, PeriodPage));
const DocumentPages = [...routePages.document, ...routePages.documentUnion].map(
  (path) => page(path, DocumentPage),
);
const DocumentInfoPages = routePages.documentInfo.map((path) =>
  page(path, DocumentInfoPage),
);
const HistoryPages = routePages.history.map((path) =>
  page(path, RequestHistoryPage),
);
const ScheduleInfoPages = routePages.scheduleInfo.map((path) =>
  page(path, ScheduleInfoPage),
);
const RequestInfoPages = routePages.requestInfo.map((path) =>
  page(path, RequestInfoPage),
);

const ReportPages = [
  routesPath.report.notIncomedMonthsComissions.root,
  routesPath.report.notIncomedAdvancedComissions.root,
  routesPath.report.notIncomedPackageChangeComissions.root,
  routesPath.report.errorComcRequests.root,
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
      ...HistoryPages,
      ...ScheduleInfoPages,
      ...RequestInfoPages,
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
        path: routesPath.schedule.root,
        element: withSuspense(SchedulePage),
      },
      {
        path: routesPath.package.root,
        element: withSuspense(PackagePage),
      },
      {
        path: routesPath.report.root,
        element: withSuspense(ReportChartPage),
      },
      {
        path: routesPath.report.cardIndexControl.root,
        element: withSuspense(ReportCardIndexControlPage),
      },
    ],
  },

  {
    path: "*",
    element: <NotFoundPage />,
    errorElement: <RouterErrorBoundary />,
  },
];
