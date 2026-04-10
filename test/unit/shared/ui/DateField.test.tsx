import { DateFieldUI } from "@shared/ui/DateField/DateField";
import { screen } from "@testing-library/react";
import { Form } from "react-final-form";
import { describe, expect, it } from "vitest";
import { renderWithAdmiralTheme } from "../../../renderWithAdmiralTheme";

describe("DateFieldUI", () => {
  it("рендерит поле даты без времени", () => {
    renderWithAdmiralTheme(
      <Form
        onSubmit={() => {}}
        initialValues={{ docDate: "" }}
        render={() => (
          <DateFieldUI name="docDate" label="Дата документа" type="date" />
        )}
      />,
    );
    expect(screen.getByTestId("form-date-docDate")).toBeInTheDocument();
  });
});
