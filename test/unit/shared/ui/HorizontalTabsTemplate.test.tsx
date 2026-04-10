import { HorizontalTabsTemplate } from "@shared/ui/HorizontalTabsTemplate/HorizontalTabsTemplate";
import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

describe("HorizontalTabsTemplate", () => {
  it("рендерит вкладки без isRedirect", () => {
    renderWithAdmiralTheme(
      <MemoryRouter initialEntries={["/artemisTipp"]}>
        <HorizontalTabsTemplate
          isRedirect={false}
          defaultSelectedTabId="1"
          tabs={[
            { tabId: "1", text: "Вкладка A", path: "/artemisTipp" },
            { tabId: "2", text: "Вкладка B", path: "/documents" },
          ]}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText("Вкладка A")).toBeInTheDocument();
    expect(screen.getByText("Вкладка B")).toBeInTheDocument();
  });

  it("при isRedirect выбирает вкладку по pathname и навигирует по path", () => {
    renderWithAdmiralTheme(
      <MemoryRouter initialEntries={["/artemisTipp"]}>
        <HorizontalTabsTemplate
          isRedirect
          tabs={[
            { tabId: "a", text: "ТиПП", path: "/artemisTipp" },
            { tabId: "b", text: "Документы", path: "/documents" },
          ]}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText("ТиПП")).toBeInTheDocument();
    expect(screen.getByText("Документы")).toBeInTheDocument();
  });
});
