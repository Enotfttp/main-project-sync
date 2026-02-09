import {
  StyledDropDown,
  StyledFieldsBlock,
  StyledSubContainer,
  StyledTDropDown,
} from "./styled";
import { DropDown, InputFieldUI } from "@shared/ui";
import React from "react";

export const VatDocumentData = ({ name }: { name: string }) => {
  return (
    <StyledSubContainer>
      <StyledDropDown>
        <DropDown
          headerChildren={
            <StyledTDropDown font="Header/H6">
              VatDocument Information
            </StyledTDropDown>
          }
        >
          <StyledFieldsBlock>
            <InputFieldUI
              type="number"
              dimension="m"
              name={`${name}.vatDocumentType.amountFullNds`}
              label="AmountFullNds"
            />
            <InputFieldUI
              type="number"
              dimension="m"
              name={`${name}.vatDocumentType.vatRate`}
              label="VatRate"
            />
            <InputFieldUI
              type="number"
              dimension="m"
              name={`${name}.vatDocumentType.amountNdsCur`}
              label="AmountNdsCur"
            />
          </StyledFieldsBlock>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
