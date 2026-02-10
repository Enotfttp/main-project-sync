import { StyledMainLayout } from "./MainLayout.styled";
import { Breadcrumbs, Header } from "../index";
import { ModalProvider } from "@features/ModalRouting/ModalProvider";
import { ModalRouteHandler } from "@features/ModalRouting/ModalRouteHanlder";
import * as React from "react";
import { Outlet, useLocation } from "react-router-dom";

export const MainLayout = () => {
  const location = useLocation();

  return (
    <ModalProvider>
      <Header />
      <StyledMainLayout>
        {location.pathname.split("/").length > 2 && <Breadcrumbs />}
        <Outlet />
      </StyledMainLayout>
      <ModalRouteHandler />
    </ModalProvider>
  );
};
