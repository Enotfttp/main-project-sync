import {
  StyledDropDown,
  StyledFieldsBlock,
  StyledSubContainer,
  StyledTDropDown,
} from "./styled";
import { EProcessCode } from "@entities/artemisTipp/types";
import { DateFieldUI, DropDown, SelectFieldUI } from "@shared/ui";
import React from "react";

export const ProcessDocData = ({ name }: { name: string }) => {
  return (
    <StyledSubContainer>
      <StyledDropDown>
        <DropDown
          headerChildren={
            <StyledTDropDown required font="Header/H6">
              ProcessDoc Information
            </StyledTDropDown>
          }
        >
          <StyledFieldsBlock>
            <SelectFieldUI
              required
              name={`${name}.processDoc.processCode`}
              label="Код управляющего признака (processCode)"
              placeholder="Выберите код управляющего признака..."
              options={Object.entries(EProcessCode).map(([key, val]) => ({
                value: key,
                label: val,
              }))}
            />
            <DateFieldUI
              required
              dimension="m"
              name={`${name}.processDoc.processStartDate`}
              label="Дата начала списания комиссии (processStartDate)"
              withTime
            />

            <DateFieldUI
              required
              dimension="m"
              name={`${name}.processDoc.processEndDate`}
              label="Дата окончания списания комиссии (processEndDate)"
              withTime
            />
          </StyledFieldsBlock>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
