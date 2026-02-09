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
              label="Package Trfid"
            />
            <InputFieldUI
              dimension="m"
              name={`${name}.newPackageData.name`}
              label="Package Name"
            />
            <InputFieldUI
              dimension="m"
              name={`${name}.newPackageData.trfNumber`}
              label="TRF Number"
            />
          </StyledFieldsBlock>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
