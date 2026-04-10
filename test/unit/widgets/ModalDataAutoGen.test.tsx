import { ComcRequestContentDtoEventType } from "@entities/artemis-tipp-incoming-messages";
import { ModalDataAutoGen } from "@widgets/Modals/ModalAddRequest/components/ModalDataAutoGen/ModalDataAutoGen";
import type { TActionTypes } from "@widgets/Modals/ModalAddRequest/ModalAddRequest.types";
import { EMPTY_COMC_MESSAGE } from "@widgets/Modals/ModalAddRequest/utils";
import { fireEvent, screen } from "@testing-library/react";
import type { FormApi } from "final-form";
import arrayMutators from "final-form-arrays";
import { Form } from "react-final-form";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { renderWithAdmiralTheme } from "../../renderWithAdmiralTheme";

function ModalDataAutoGenHarness({
  typeAction,
  indexField,
  initialValues,
  initialEventType,
}: {
  typeAction: TActionTypes;
  indexField: number | null;
  initialValues?: Record<string, unknown>;
  initialEventType?: ComcRequestContentDtoEventType;
}) {
  const [open, setOpen] = useState(true);
  const [eventType, setEventType] = useState<
    ComcRequestContentDtoEventType | undefined
  >(initialEventType);

  return (
    <Form
      mutators={{ ...arrayMutators }}
      initialValues={
        initialValues ?? {
          metadata: { ...EMPTY_COMC_MESSAGE.metadata },
          comcMessages: [],
        }
      }
      onSubmit={() => {}}
      render={() => (
        <ModalDataAutoGen
          isOpen={open}
          setOpen={setOpen}
          selectedEventType={eventType}
          setSelectedEventType={setEventType}
          typeAction={typeAction}
          indexField={indexField}
        />
      )}
    />
  );
}

describe("ModalDataAutoGen", () => {
  it("показывает модалку с выбором event type и чекбоксами контракта", () => {
    renderWithAdmiralTheme(
      <ModalDataAutoGenHarness typeAction="fill" indexField={null} />,
    );
    expect(
      screen.getByText("Дополнительная настройка автогенерации"),
    ).toBeInTheDocument();
    expect(screen.getByText("Нулевой контракт")).toBeInTheDocument();
    expect(screen.getByText("Ненулевой контракт")).toBeInTheDocument();
  });

  it("основная кнопка неактивна без event type", () => {
    renderWithAdmiralTheme(
      <ModalDataAutoGenHarness typeAction="fill" indexField={null} />,
    );
    expect(
      screen.getByRole("button", { name: "Заполнить все поля" }),
    ).toBeDisabled();
  });

  it('typeAction "message": добавляет comcMessages по клику', () => {
    let form: FormApi<Record<string, unknown>> | null = null;
    renderWithAdmiralTheme(
      <Form
        mutators={{ ...arrayMutators }}
        initialValues={{
          metadata: { ...EMPTY_COMC_MESSAGE.metadata },
          comcMessages: [],
        }}
        onSubmit={() => {}}
        render={({ form: f }) => {
          form = f;
          return (
            <ModalDataAutoGen
              isOpen
              setOpen={() => {}}
              selectedEventType={
                ComcRequestContentDtoEventType.PACKAGE_ACTIVATION
              }
              setSelectedEventType={() => {}}
              typeAction="message"
              indexField={null}
            />
          );
        }}
      />,
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Сгенерировать сообщение" }),
    );
    expect(form?.getState().values.comcMessages?.length).toBeGreaterThan(0);
  });

  it('typeAction "fill" при пустых сообщениях добавляет сообщение и metadata', () => {
    let form: FormApi<Record<string, unknown>> | null = null;
    renderWithAdmiralTheme(
      <Form
        mutators={{ ...arrayMutators }}
        initialValues={{
          metadata: { ...EMPTY_COMC_MESSAGE.metadata },
          comcMessages: [],
        }}
        onSubmit={() => {}}
        render={({ form: f }) => {
          form = f;
          return (
            <ModalDataAutoGen
              isOpen
              setOpen={() => {}}
              selectedEventType={
                ComcRequestContentDtoEventType.PACKAGE_ACTIVATION
              }
              setSelectedEventType={() => {}}
              typeAction="fill"
              indexField={null}
            />
          );
        }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Заполнить все поля" }));
    const values = form?.getState().values;
    expect(values?.comcMessages?.length).toBeGreaterThan(0);
    expect(values?.metadata).toBeDefined();
  });

  it('typeAction "fill" обновляет существующее сообщение и сохраняет uuid metadata', () => {
    const one = {
      ...EMPTY_COMC_MESSAGE.comcMessages,
      eventType: ComcRequestContentDtoEventType.PACKAGE_ACTIVATION,
    };
    let form: FormApi<Record<string, unknown>> | null = null;
    renderWithAdmiralTheme(
      <Form
        mutators={{ ...arrayMutators }}
        initialValues={{
          metadata: { uuid: "keep", timestamp: "", systemCode: "" },
          comcMessages: [one],
        }}
        onSubmit={() => {}}
        render={({ form: f }) => {
          form = f;
          return (
            <ModalDataAutoGen
              isOpen
              setOpen={() => {}}
              selectedEventType={
                ComcRequestContentDtoEventType.PACKAGE_ACTIVATION
              }
              setSelectedEventType={() => {}}
              typeAction="fill"
              indexField={null}
            />
          );
        }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Заполнить все поля" }));
    expect(form?.getState().values.comcMessages?.length).toBe(1);
    expect((form?.getState().values.metadata as { uuid?: string })?.uuid).toBe(
      "keep",
    );
  });

  it('typeAction "fill-comsMessages" обновляет сообщение по indexField', () => {
    const stub = {
      ...EMPTY_COMC_MESSAGE.comcMessages,
      eventType: ComcRequestContentDtoEventType.PACKAGE_ACTIVATION,
      documentSourceGuid: "src-before",
    };
    let form: FormApi<Record<string, unknown>> | null = null;
    renderWithAdmiralTheme(
      <Form
        mutators={{ ...arrayMutators }}
        initialValues={{
          metadata: EMPTY_COMC_MESSAGE.metadata,
          comcMessages: [stub],
        }}
        onSubmit={() => {}}
        render={({ form: f }) => {
          form = f;
          return (
            <ModalDataAutoGen
              isOpen
              setOpen={() => {}}
              selectedEventType={
                ComcRequestContentDtoEventType.PACKAGE_ACTIVATION
              }
              setSelectedEventType={() => {}}
              typeAction="fill-comsMessages"
              indexField={0}
            />
          );
        }}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Заполнить все поля" }));
    const msg = form?.getState().values.comcMessages?.[0] as
      | { documentSourceGuid?: string }
      | undefined;
    expect(msg?.documentSourceGuid).toBeDefined();
    expect(msg?.documentSourceGuid).not.toBe("src-before");
  });

  it("Отмена закрывает модалку", () => {
    renderWithAdmiralTheme(
      <ModalDataAutoGenHarness
        typeAction="fill"
        indexField={null}
        initialEventType={ComcRequestContentDtoEventType.PACKAGE_ACTIVATION}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Отмена" }));
    expect(
      screen.queryByText("Дополнительная настройка автогенерации"),
    ).not.toBeInTheDocument();
  });

  it("переключает чекбоксы контракта", () => {
    renderWithAdmiralTheme(
      <ModalDataAutoGenHarness
        typeAction="message"
        indexField={null}
        initialEventType={ComcRequestContentDtoEventType.PACKAGE_ACTIVATION}
      />,
    );
    const boxes = screen.getAllByRole("checkbox");
    expect(boxes.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(boxes[1]!);
    fireEvent.click(boxes[0]!);
  });
});
