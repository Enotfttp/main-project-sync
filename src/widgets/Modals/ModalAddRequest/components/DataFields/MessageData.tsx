import {
  StyledDropDown,
  StyledFieldsBlock,
  StyledSubContainer,
  StyledTDropDown,
} from "./styled";
import { DateFieldUI, DropDown, InputFieldUI } from "@shared/ui";
import React from "react";

export const MessageData = ({ name }: { name: string }) => {
  return (
    <StyledSubContainer>
      <StyledDropDown>
        <DropDown
          headerChildren={
            <StyledTDropDown required font="Header/H6">
              Message
            </StyledTDropDown>
          }
        >
          <StyledFieldsBlock>
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.message.uuid`}
              label="Универсальный идентификатор сообщения (uuid)"
            />
            <DateFieldUI
              required
              dimension="m"
              name={`${name}.message.timestamp`}
              label="Дата и время создания сообщения (timestamp)"
              withTime
            />
          </StyledFieldsBlock>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
