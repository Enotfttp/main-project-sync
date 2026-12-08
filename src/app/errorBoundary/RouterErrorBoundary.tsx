import { NotFoundPage } from "./NotFoundPage";
import { ErrorLayout } from "./RouterErrorBoundary.styled";
import { routesPath } from "../routes/routesPath";
import { ErrorState } from "@features/server-error";
import { getErrorStatus } from "@shared/api";
import { useLayoutEffect } from "react";
import {
  isRouteErrorResponse,
  useNavigate,
  useRevalidator,
  useRouteError,
} from "react-router-dom";

let goingBack = false;

window.addEventListener("popstate", () => {
  goingBack = false;
});

export const RouterErrorBoundary = () => {
  const navigate = useNavigate();
  const revalidator = useRevalidator();
  const error = useRouteError();
  const isMissingRoute = isRouteErrorResponse(error) && error.status === 404;
  const status = isRouteErrorResponse(error)
    ? error.status
    : getErrorStatus(error);
  const historyIndex = window.history.state?.idx;
  const returnToPreviousPage =
    !isMissingRoute &&
    status === 404 &&
    typeof historyIndex === "number" &&
    historyIndex > 0;

  useLayoutEffect(() => {
    if (!returnToPreviousPage || goingBack) return;

    goingBack = true;
    navigate(-1);
  }, [returnToPreviousPage, navigate]);

  const handleClose = () => {
    const currentIndex = window.history.state?.idx;

    if (typeof currentIndex === "number" && currentIndex > 0) {
      navigate(-1);
      return;
    }

    navigate(routesPath.root);
  };

  const handleRetry = () => {
    revalidator.revalidate();
  };

  if (isMissingRoute) return <NotFoundPage />;
  if (returnToPreviousPage) return null;

  return (
    <ErrorLayout>
      <ErrorState
        status={status}
        error={error}
        onClose={handleClose}
        onRetry={handleRetry}
      />
    </ErrorLayout>
  );
};
