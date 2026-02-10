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
              label="Сумма со ставкой НДС (amountFullNds)"
            />
            <InputFieldUI
              type="number"
              dimension="m"
              name={`${name}.vatDocumentType.vatRate`}
              label="Ставка НДС, которая была использована в расчете (vatRate)"
            />
            <InputFieldUI
              type="number"
              dimension="m"
              name={`${name}.vatDocumentType.amountNdsCur`}
              label="Сумма НДС в валюте тарифа (amountNdsCur)"
            />
          </StyledFieldsBlock>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
