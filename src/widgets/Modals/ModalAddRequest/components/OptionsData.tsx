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
              label="Option Trfid"
            />
            <InputFieldUI
              dimension="m"
              name={`${name}.optionData.kpp`}
              label="Option Name"
            />
            <InputFieldUI
              dimension="m"
              name={`${name}.optionData.trfNumber`}
              label="TRF Number"
            />
          </StyledFieldsBlock>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
