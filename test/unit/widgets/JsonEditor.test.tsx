import { JsonEditor } from "@widgets/Modals/ModalFileUploader/components/JsonEditor";
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";

describe("JsonEditor", () => {
  it("рендерит подпись и вызывает onChange при вводе", () => {
    const onChange = vi.fn();
    renderWithAdmiralTheme(<JsonEditor value='{"a":1}' onChange={onChange} />);
    expect(screen.getByText("Редактируйте JSON")).toBeInTheDocument();
    const ta = screen.getByPlaceholderText(
      '{"metadata": {}, "comcMessages": []}',
    );
    fireEvent.change(ta, { target: { value: "{}" } });
    expect(onChange).toHaveBeenCalledWith("{}");
  });

  it("показывает ошибку парсинга и пункты валидации", () => {
    renderWithAdmiralTheme(
      <JsonEditor
        value="{}"
        onChange={() => {}}
        error="Невалидный JSON"
        validationErrors={["поле metadata обязательно"]}
      />,
    );
    expect(screen.getByText("Невалидный JSON")).toBeInTheDocument();
    expect(screen.getByText("поле metadata обязательно")).toBeInTheDocument();
    expect(
      screen.getByText("Ошибки валидации (IncomingMessageDto):"),
    ).toBeInTheDocument();
  });
});
