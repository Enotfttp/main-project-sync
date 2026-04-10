import { useModalManager } from "@features/ModalRouting/useModalManager";
import { act, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { describe, expect, it } from "vitest";

function SearchProbe() {
  const { search, pathname } = useLocation();
  return (
    <div>
      <span data-testid="search">{search}</span>
      <span data-testid="pathname">{pathname}</span>
    </div>
  );
}

describe("useModalManager", () => {
  it("openModal добавляет modal и params в search", () => {
    function OpenProbe() {
      const { openModal } = useModalManager();
      return (
        <>
          <SearchProbe />
          <button
            type="button"
            onClick={() =>
              openModal("modalDocument", {
                params: { id: "42" },
                preserveExistingParams: true,
              })
            }
          >
            open
          </button>
        </>
      );
    }

    render(
      <MemoryRouter initialEntries={["/page?keep=1"]}>
        <OpenProbe />
      </MemoryRouter>,
    );

    act(() => {
      screen.getByRole("button", { name: "open" }).click();
    });

    const search = new URLSearchParams(
      screen.getByTestId("search").textContent ?? "",
    );
    expect(search.get("modal")).toBe("modalDocument");
    expect(search.get("id")).toBe("42");
    expect(search.get("keep")).toBe("1");
  });

  it("openModal без preserveExistingParams очищает предыдущие параметры", () => {
    function OpenProbe() {
      const { openModal } = useModalManager();
      return (
        <>
          <SearchProbe />
          <button
            type="button"
            onClick={() =>
              openModal("m1", {
                params: { a: "1" },
                preserveExistingParams: false,
              })
            }
          >
            open
          </button>
        </>
      );
    }

    render(
      <MemoryRouter initialEntries={["/p?old=x"]}>
        <OpenProbe />
      </MemoryRouter>,
    );

    act(() => {
      screen.getByRole("button", { name: "open" }).click();
    });

    const search = new URLSearchParams(
      screen.getByTestId("search").textContent ?? "",
    );
    expect(search.get("modal")).toBe("m1");
    expect(search.get("a")).toBe("1");
    expect(search.get("old")).toBeNull();
  });

  it("closeModal убирает modal и сохраняет preserveParams по умолчанию", () => {
    function CloseProbe() {
      const { closeModal } = useModalManager();
      return (
        <>
          <SearchProbe />
          <button type="button" onClick={() => closeModal()}>
            close
          </button>
        </>
      );
    }

    render(
      <MemoryRouter initialEntries={["/p?modal=doc&page=1&sort=asc&other=99"]}>
        <CloseProbe />
      </MemoryRouter>,
    );

    act(() => {
      screen.getByRole("button", { name: "close" }).click();
    });

    const search = new URLSearchParams(
      screen.getByTestId("search").textContent ?? "",
    );
    expect(search.get("modal")).toBeNull();
    expect(search.get("page")).toBe("1");
    expect(search.get("sort")).toBe("asc");
    expect(search.get("other")).toBeNull();
  });

  it("getModalParam и isModalOpen", () => {
    function ReadProbe() {
      const { getModalParam, isModalOpen } = useModalManager();
      return (
        <div>
          <span data-testid="id">{getModalParam("id") ?? ""}</span>
          <span data-testid="any">{String(isModalOpen())}</span>
          <span data-testid="named">
            {String(isModalOpen("modalRequestType"))}
          </span>
        </div>
      );
    }

    render(
      <MemoryRouter initialEntries={["/p?modal=modalRequestType&id=new"]}>
        <ReadProbe />
      </MemoryRouter>,
    );

    expect(screen.getByTestId("id")).toHaveTextContent("new");
    expect(screen.getByTestId("any")).toHaveTextContent("true");
    expect(screen.getByTestId("named")).toHaveTextContent("true");
  });
});
