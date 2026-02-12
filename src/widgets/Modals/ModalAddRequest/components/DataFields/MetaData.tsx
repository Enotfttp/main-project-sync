import {
  ButtonAfterArrowDropDown,
  StyledDataContainer,
  StyledDropDown,
  StyledTDropDown,
} from "./MetaData.styled";
import { autoFillForm } from "../ModalDataAutoGen/utils";
import { DateFieldUI, DropDown, InputFieldUI } from "@shared/ui";
import React from "react";
import { useForm } from "react-final-form";

export const MetaData = () => {
  const form = useForm();

  const onHandleFill = () => {
    const values = form.getState().values;
    const resultMetadata = autoFillForm({
      metadata: values?.metadata,
    }).metadata;

    form.change("metadata", {
      ...resultMetadata,
    });
  };

  return (
    <StyledDropDown>
      <DropDown
        headerChildren={
          <StyledTDropDown required font="Header/H4">
            Metadata
          </StyledTDropDown>
        }
        afterArrowChildren={
          <ButtonAfterArrowDropDown
            type="button"
            dimension="s"
            appearance="secondary"
            onClick={onHandleFill}
          >
            Заполнить все поля
          </ButtonAfterArrowDropDown>
        }
      >
        <StyledDataContainer>
          <InputFieldUI
            required
            dimension="m"
            name="metadata.uuid"
            label="Универсальный идентификатор сообщения (uuid)"
          />
          <DateFieldUI
            required
            dimension="m"
            name="metadata.timestamp"
            label="Дата и время создания сообщения (timestamp)"
            withTime
          />
          <InputFieldUI
            required
            dimension="m"
            name="metadata.systemCode"
            label="Код подсистемы (systemCode)"
          />
        </StyledDataContainer>
      </DropDown>
    </StyledDropDown>
  );
};
