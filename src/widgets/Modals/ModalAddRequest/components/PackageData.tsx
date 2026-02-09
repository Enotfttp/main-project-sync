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
              label="Package Trfid"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.packageData.name`}
              label="Package Name"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.packageData.trfNumber`}
              label="TRF Number"
            />
          </StyledFieldsBlock>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
