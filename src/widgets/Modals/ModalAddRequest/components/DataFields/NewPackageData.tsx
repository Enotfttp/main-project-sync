import {
  StyledDropDown,
  StyledFieldsBlock,
  StyledSubContainer,
  StyledTDropDown,
} from "./styled";
import { DropDown, InputFieldUI } from "@shared/ui";
import React from "react";

export const NewPackageData = ({ name }: { name: string }) => {
  return (
    <StyledSubContainer>
      <StyledDropDown>
        <DropDown
          headerChildren={
            <StyledTDropDown font="Header/H6">New Package Data</StyledTDropDown>
          }
        >
          <StyledFieldsBlock>
            <InputFieldUI
              dimension="m"
              name={`${name}.newPackageData.trfid`}
              label="Сквозной идентификатор пакета услуг из 1745 ОПС Ценовые условия и решения ЮЛ (trfid)"
            />
            <InputFieldUI
              dimension="m"
              name={`${name}.newPackageData.name`}
              label="Наименование ПУ (name) "
            />
            <InputFieldUI
              dimension="m"
              name={`${name}.newPackageData.trfNumber`}
              label="Номер ПУ (trfNumber)"
            />
          </StyledFieldsBlock>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
