import { RangeWithInput } from "@shared/ui/RangeWithInput/RangeWithInput";
import { Form } from "react-final-form";
import { describe, expect, it } from "vitest";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";

describe("RangeWithInput", () => {
  it("рендерит поле диапазона", () => {
    const { container } = renderWithAdmiralTheme(
      <Form
        onSubmit={() => {}}
        render={() => (
          <RangeWithInput name="range" label="Диапазон" min={0} max={100} />
        )}
      />,
    );
    expect(
      container.querySelector('[data-container-id="rangeInput"]'),
    ).toBeInTheDocument();
  });
});
