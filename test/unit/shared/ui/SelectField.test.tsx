import { SelectFieldUI } from "@shared/ui/SelectField/SelectField";
import { Form } from "react-final-form";
import { describe, expect, it } from "vitest";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";

describe("SelectFieldUI", () => {
  it("рендерит select с опциями", () => {
    const { container } = renderWithAdmiralTheme(
      <Form
        onSubmit={() => {}}
        render={() => (
          <SelectFieldUI
            name="city"
            label="Город"
            options={[
              { value: "msk", label: "Москва" },
              { value: "spb", label: "СПб" },
            ]}
          />
        )}
      />,
    );
    expect(
      container.querySelector('[data-container-id="selectFieldId"]'),
    ).toBeInTheDocument();
  });
});
