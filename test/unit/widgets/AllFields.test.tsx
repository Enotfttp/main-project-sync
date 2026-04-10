import { ComcRequestContentDtoEventType } from "@entities/artemis-tipp-incoming-messages";
import { AllFields } from "@widgets/Modals/ModalAddRequest/components/AllFields/AllFields";
import type { TActionTypes } from "@widgets/Modals/ModalAddRequest/ModalAddRequest.types";
import { EMPTY_COMC_MESSAGE } from "@widgets/Modals/ModalAddRequest/utils";
import { screen } from "@testing-library/react";
import arrayMutators from "final-form-arrays";
import { Form } from "react-final-form";
import { useRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";

function AllFieldsHarness() {
  const typeAction = useRef<TActionTypes>("fill");
  const indexField = useRef<number | null>(null);
  const msg = {
    ...EMPTY_COMC_MESSAGE.comcMessages,
    eventType: ComcRequestContentDtoEventType.PACKAGE_ACTIVATION,
  };
  return (
    <Form
      onSubmit={() => {}}
      mutators={{ ...arrayMutators }}
      initialValues={{ comcMessages: [msg] }}
      render={() => (
        <AllFields
          setOpen={vi.fn()}
          typeAction={typeAction}
          indexField={indexField}
          setSelectedEventType={vi.fn()}
        />
      )}
    />
  );
}

describe("AllFields", () => {
  it("рендерит сообщение и секции при одном COMC и типе PACKAGE_ACTIVATION", () => {
    renderWithAdmiralTheme(<AllFieldsHarness />);
    expect(screen.getByText(/Message №1/)).toBeInTheDocument();
    expect(screen.getByText("Base Data")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Добавить новое сообщение" }),
    ).toBeInTheDocument();
  });
});
