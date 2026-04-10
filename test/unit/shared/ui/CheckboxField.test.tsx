import { CheckboxFieldUI } from "@shared/ui/CheckboxField/CheckboxField";
import { Form } from "react-final-form";
import { fireEvent, screen } from "@testing-library/react";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

describe("CheckboxFieldUI", () => {
  it("переключает checkbox", () => {
    renderWithAdmiralTheme(
      <Form
        onSubmit={() => {}}
        render={({ handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <CheckboxFieldUI name="agree" type="checkbox" label="Согласен" />
          </form>
        )}
      />,
    );

    const cb = screen.getByTestId("form-checkbox-agree");
    expect(cb).not.toBeChecked();
    fireEvent.click(cb);
    expect(cb).toBeChecked();
  });
});
