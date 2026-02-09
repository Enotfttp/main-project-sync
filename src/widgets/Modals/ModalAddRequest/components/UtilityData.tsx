import {
  StyledDropDown,
  StyledFieldsBlock,
  StyledSubContainer,
  StyledTDropDown,
} from "./styled";
import { DropDown, InputFieldUI } from "@shared/ui";
import React from "react";

export const UtilityData = ({ name }: { name: string }) => {
  return (
    <StyledSubContainer>
      <StyledDropDown>
        <DropDown
          headerChildren={
            <StyledTDropDown required font="Header/H6">
              Utility Information
            </StyledTDropDown>
          }
        >
          <StyledFieldsBlock>
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.utility.currencyTariff`}
              label="CurrencyTariff"
            />
            <InputFieldUI
              required
              type="number"
              dimension="m"
              name={`${name}.utility.amountFullCur`}
              label="AmountFullCur"
            />
            <InputFieldUI
              required
              type="number"
              dimension="m"
              name={`${name}.utility.priority`}
              label="Priority"
            />
          </StyledFieldsBlock>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
