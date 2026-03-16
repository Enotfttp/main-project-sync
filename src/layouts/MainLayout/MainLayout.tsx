import { StyledMainLayout } from "./MainLayout.styled";
import { Breadcrumbs, Header } from "../index";
import { routesPath } from "@app/providers";
import { ModalProvider } from "@features/ModalRouting/ModalProvider";
import { ModalRouteHandler } from "@features/ModalRouting/ModalRouteHanlder";
import { HorizontalTabsTemplate } from "@shared/ui";
import * as React from "react";
import { useMemo } from "react";
import { Outlet, useLocation } from "react-router-dom";

export const MainLayout = () => {
  const location = useLocation();

  const tabs = useMemo(
    () => [
      {
        text: routesPath.artemis.label,
        tabId: "1",
        path: routesPath.artemis.root,
      },
      {
        text: routesPath.documents.label,
        tabId: "2",
        path: routesPath.documents.root,
      },
    ],
    [],
  );

  return (
    <ModalProvider>
      <Header />
      <StyledMainLayout>
        <HorizontalTabsTemplate tabs={tabs} isRedirect />
        {location.pathname.split("/").length > 2 && <Breadcrumbs />}
        <Outlet />
      </StyledMainLayout>
      <ModalRouteHandler />
    </ModalProvider>
  );
};
