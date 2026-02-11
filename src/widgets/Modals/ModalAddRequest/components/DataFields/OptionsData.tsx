import {
  StyledDropDown,
  StyledFieldsBlock,
  StyledSubContainer,
  StyledTDropDown,
} from "./styled";
import { DropDown, InputFieldUI } from "@shared/ui";
import React from "react";

export const OptionsData = ({ name }: { name: string }) => {
  return (
    <StyledSubContainer>
      <StyledDropDown>
        <DropDown
          headerChildren={
            <StyledTDropDown font="Header/H6">
              Option Information
            </StyledTDropDown>
          }
        >
          <StyledFieldsBlock>
            <InputFieldUI
              dimension="m"
              name={`${name}.optionData.trfid`}
              label="Сквозной идентификатор пакета услуг из 1745 ОПС Ценовые условия и решения ЮЛ (trfid)"
            />
            <InputFieldUI
              dimension="m"
              name={`${name}.optionData.name`}
              label="Наименование ДО (name)"
            />
            <InputFieldUI
              dimension="m"
              name={`${name}.optionData.trfNumber`}
              label="Номер ДО в тарифном сборнике (trfNumber)"
            />
          </StyledFieldsBlock>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
