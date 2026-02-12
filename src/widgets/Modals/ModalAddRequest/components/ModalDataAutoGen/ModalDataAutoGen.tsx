import {
  Row,
  StyleCheckboxContainer,
  StyledActions,
  StyledModalContent,
} from "./ModalDataAutoGen.styled";
import { autoFillForm } from "./utils";
import { Button, Checkbox, Option, Select, T } from "@admiral-ds/react-ui";
import { EventType, IArtemisTipp } from "@entities/artemisTipp/types";
import { Modal } from "@shared/ui";
import { TActionTypes } from "@widgets/Modals";
import React, { FC, useState } from "react";
import { useForm } from "react-final-form";

interface IProps {
  isOpen: boolean;
  setOpen(isOpen: boolean): void;
  typeAction: TActionTypes;
  indexField: number | null;
}

export const ModalDataAutoGen: FC<IProps> = ({
  isOpen,
  setOpen,
  typeAction,
  indexField,
}) => {
  const form = useForm<IArtemisTipp>();
  const [isNullableChecked, setNullableChecked] = useState<boolean>(true);

  const [selectValue, setSelectValue] =
    useState<keyof typeof EventType>("PACKAGE_ACTIVATION");

  const autoGenMessageFields = () => {
    form.mutators.push("comcMessages", {
      ...autoFillForm({}, isNullableChecked, selectValue).comcMessages,
    });
  };

  const fillFieldsComcMessage = () => {
    const { values } = form.getState();
    const currentMessage = values?.comcMessages[indexField as number] || {};

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    form.change(`comcMessages[${indexField as number}]` as any, {
      ...autoFillForm(
        { comcMessages: currentMessage },
        isNullableChecked,
        selectValue,
      ).comcMessages,
    });
  };

  const allFillFields = () => {
    const { values } = form.getState();

    const currentMessage = values?.comcMessages || [];
    const currentMetadata = values?.metadata || {};

    if (!currentMessage?.length) {
      autoGenMessageFields();
    } else {
      currentMessage.forEach((value, index) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        form.change(`comcMessages[${index}]` as any, {
          ...autoFillForm(
            { comcMessages: value },
            isNullableChecked,
            selectValue,
          ).comcMessages,
        });
      });
    }

    const resultMetadata = autoFillForm({ metadata: currentMetadata }).metadata;

    form.change("metadata", {
      ...resultMetadata,
    });
  };

  const handleClick = () => {
    if (typeAction === "message") {
      autoGenMessageFields();
    } else if (typeAction === "fill") {
      allFillFields();
    } else {
      if (typeof indexField === "number") fillFieldsComcMessage();
    }
    setOpen(false);
  };

  return (
    <Modal
      isOpen={isOpen}
      setClose={() => setOpen(false)}
      title="Дополнительная настройка автогенерации"
      titleFont="Header/H4"
    >
      {{
        contentChildren: (
          <>
            <StyledModalContent>
              <Select
                value={`${EventType[selectValue]} (${selectValue})`}
                onSelectedChange={(val) =>
                  setSelectValue(val as keyof typeof EventType)
                }
                placeholder="Выберите event type"
              >
                {Object.entries(EventType).map(([key, val]) => (
                  <Option key={key} value={key}>{`${val} (${key})`}</Option>
                ))}
              </Select>
              <StyleCheckboxContainer>
                <Row>
                  <Checkbox
                    checked={isNullableChecked}
                    onChange={() => setNullableChecked((val) => !val)}
                  />
                  <T font="Body/Body 1 Long" as="div">
                    Нулевой контракт
                  </T>
                </Row>
                <Row>
                  <Checkbox
                    checked={!isNullableChecked}
                    onChange={() => setNullableChecked((val) => !val)}
                  />
                  <T font="Body/Body 1 Long" as="div">
                    Ненулевой контракт
                  </T>
                </Row>
              </StyleCheckboxContainer>
            </StyledModalContent>
          </>
        ),
        btnChildren: (
          <StyledActions>
            <Button
              dimension="m"
              appearance="secondary"
              onClick={() => setOpen(false)}
            >
              Отмена
            </Button>
            <Button dimension="m" onClick={handleClick}>
              {typeAction === "message"
                ? "Сгенерировать сообщение"
                : "Заполнить все поля"}
            </Button>
          </StyledActions>
        ),
      }}
    </Modal>
  );
};
