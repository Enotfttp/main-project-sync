import { routesPath } from "./routesPath";
import { NotFoundPage } from "@app/providers/errorBoundary/NotFoundPage.tsx";
import { RouterErrorBoundary } from "@app/providers/errorBoundary/RouterErrorBoundary";
import { MainLayout } from "@layouts/index";
import { ArtemisPage } from "@pages/index";
import { Loader } from "@shared/ui";
import React, { JSX, Suspense } from "react";
import { Navigate, RouteObject } from "react-router-dom";

const withSuspense = (
  Component: React.LazyExoticComponent<() => JSX.Element>,
) => (
  <Suspense fallback={<Loader />}>
    <Component />
  </Suspense>
);

export const routes: RouteObject[] = [
  {
    path: routesPath.root,
    element: <Navigate to={routesPath.artemis.root} />,
    index: true,
  },

  {
    path: routesPath.root,
    element: <MainLayout />,
    errorElement: <RouterErrorBoundary />,
    children: [
      {
        path: routesPath.artemis.root,
        element: withSuspense(ArtemisPage),
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
    errorElement: <RouterErrorBoundary />,
  },
];
