import { RangeWithInput } from "@shared/ui/RangeWithInput/RangeWithInput";
import { fireEvent, screen } from "@testing-library/react";
import { Form } from "react-final-form";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";
import { describe, expect, it, vi } from "vitest";

vi.mock("@admiral-ds/react-ui", async (importOriginal) => {
  const mod = await importOriginal<typeof import("@admiral-ds/react-ui")>();
  return {
    ...mod,
    SliderRangeField: ({
      onChange,
    }: {
      onChange?: (r: { str: string; num: number }[]) => void;
    }) => (
      <button
        type="button"
        data-testid="slider-mock"
        onClick={() =>
          onChange?.([
            { str: "1", num: 1 },
            { str: "9", num: 9 },
          ])
        }
      >
        set-range
      </button>
    ),
  };
});

describe("RangeWithInput — onChange диапазона", () => {
  it("передаёт в форму объект min/max из SliderRangeField", () => {
    let submitted: unknown;
    renderWithAdmiralTheme(
      <Form
        onSubmit={(values) => {
          submitted = values;
        }}
        render={({ handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <RangeWithInput name="rng" label="Диапазон" min={0} max={10} />
            <button type="submit">go</button>
          </form>
        )}
      />,
    );
    fireEvent.click(screen.getByTestId("slider-mock"));
    fireEvent.click(screen.getByRole("button", { name: "go" }));
    expect(submitted).toMatchObject({ rng: { min: 1, max: 9 } });
  });
});
