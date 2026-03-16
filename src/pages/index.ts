import { lazy } from "react";

export const ArtemisPage = lazy(() => import("./ArtemisPage/ArtemisPage"));
export const DocumentsPage = lazy(
  () => import("./DocumentsPage/DocumentsPage"),
);
