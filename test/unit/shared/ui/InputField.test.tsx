import { InputFieldUI } from "@shared/ui/InputField/InputField";
import { Form } from "react-final-form";
import { fireEvent, screen } from "@testing-library/react";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";
import { describe, expect, it } from "vitest";

describe("InputFieldUI", () => {
  it("меняет значение и не даёт ввести больше maxLength", () => {
    renderWithAdmiralTheme(
      <Form
        onSubmit={() => {}}
        render={({ handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <InputFieldUI name="title" label="Заголовок" maxLength={3} />
          </form>
        )}
      />,
    );

    const input = screen.getByRole("textbox", { name: /заголовок/i });
    fireEvent.change(input, { target: { value: "ab" } });
    expect(input).toHaveValue("ab");

    fireEvent.change(input, { target: { value: "abcd" } });
    expect(input).toHaveValue("ab");
  });
});
