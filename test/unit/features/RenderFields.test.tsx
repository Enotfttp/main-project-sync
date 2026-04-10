import type { RenderField } from "@features/Fields/RenderFields.types";
import { renderField } from "@features/Fields/RenderFields";
import { Form } from "react-final-form";
import { screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

const base = { id: "f1", name: "field", label: "Подпись" };

function FormShell({ children }: { children: ReactNode }) {
  return (
    <Form
      onSubmit={() => {}}
      render={() => <form data-testid="form-root">{children}</form>}
    />
  );
}

describe("renderField", () => {
  it("text", () => {
    renderWithAdmiralTheme(
      <FormShell>{renderField({ ...base, type: "text" })}</FormShell>,
    );
    expect(screen.getByTestId("form-root")).toBeInTheDocument();
  });

  it("number", () => {
    renderWithAdmiralTheme(
      <FormShell>{renderField({ ...base, type: "number" })}</FormShell>,
    );
    expect(screen.getByTestId("form-root")).toBeInTheDocument();
  });

  it("boolean", () => {
    renderWithAdmiralTheme(
      <FormShell>{renderField({ ...base, type: "boolean" })}</FormShell>,
    );
    expect(screen.getByTestId("form-root")).toBeInTheDocument();
  });

  it("select", () => {
    renderWithAdmiralTheme(
      <FormShell>
        {renderField({
          ...base,
          type: "select",
          options: [{ value: "a", label: "A" }],
        })}
      </FormShell>,
    );
    expect(screen.getByTestId("form-root")).toBeInTheDocument();
  });

  it("range", () => {
    renderWithAdmiralTheme(
      <FormShell>
        {renderField({
          ...base,
          type: "range",
          min: 0,
          max: 10,
        })}
      </FormShell>,
    );
    expect(screen.getByTestId("form-root")).toBeInTheDocument();
  });

  it("неизвестный type — null", () => {
    expect(
      renderField({
        ...base,
        type: "invalid" as RenderField["type"],
      }),
    ).toBeNull();
  });
});
