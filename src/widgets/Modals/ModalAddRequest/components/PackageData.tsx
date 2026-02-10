import {
  StyledDropDown,
  StyledFieldsBlock,
  StyledSubContainer,
  StyledTDropDown,
} from "./styled";
import { DropDown, InputFieldUI } from "@shared/ui";
import React from "react";

export const PackageData = ({ name }: { name: string }) => {
  return (
    <StyledSubContainer>
      <StyledDropDown>
        <DropDown
          headerChildren={
            <StyledTDropDown required font="Header/H6">
              Package Data
            </StyledTDropDown>
          }
        >
          <StyledFieldsBlock>
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.packageData.trfid`}
              label="Сквозной идентификатор пакета услуг из 1745 ОПС Ценовые условия и решения ЮЛ (trfid)"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.packageData.name`}
              label="Наименование ПУ (name)"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.packageData.trfNumber`}
              label="Номер ПУ (trfNumber)"
            />
          </StyledFieldsBlock>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
