import { RouterErrorBoundary } from "@app/providers/errorBoundary/RouterErrorBoundary";
import { screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

describe("RouterErrorBoundary", () => {
  it("показывает текст 404 при ошибке со status 404", async () => {
    const router = createMemoryRouter(
      [
        {
          path: "/",
          element: <div />,
          errorElement: <RouterErrorBoundary />,
          loader: () => {
            throw new Response("Not Found", { status: 404 });
          },
        },
      ],
      { initialEntries: ["/"] },
    );

    renderWithAdmiralTheme(<RouterProvider router={router} />);

    expect(await screen.findByText("Страница не найдена")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "На главную" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
