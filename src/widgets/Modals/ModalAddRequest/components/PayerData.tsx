import {
  StyledBankContainer,
  StyledDropDown,
  StyledFieldsBlock,
  StyledSubContainer,
  StyledTDropDown,
} from "./styled";
import { T } from "@admiral-ds/react-ui";
import { DropDown, InputFieldUI } from "@shared/ui";
import React from "react";

export const PayerData = ({ name }: { name: string }) => {
  return (
    <StyledSubContainer>
      <StyledDropDown>
        <DropDown
          headerChildren={
            <StyledTDropDown required font="Header/H6">
              Payer Information
            </StyledTDropDown>
          }
        >
          <StyledFieldsBlock>
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.accountCode`}
              label="AccountCode"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.accountId`}
              label="AccountId"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.accountBranchCode`}
              label="AccountBranchCode"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.accountDepartmentCode`}
              label="AccountDepartmentCode"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.inn`}
              label="INN"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.kpp`}
              label="KPP"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.name`}
              label="Company Name"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.mdmCode`}
              label="mdmCode"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.contractId`}
              label="contractId"
            />
          </StyledFieldsBlock>

          {/* Bank Information */}
          <StyledBankContainer>
            <T font="Subtitle/Subtitle 2">Bank Information</T>
            <StyledFieldsBlock>
              <InputFieldUI
                required
                dimension="m"
                name={`${name}.payer.recBank.BIC`}
                label="BIC"
              />
              <InputFieldUI
                required
                dimension="m"
                name={`${name}.payer.recBank.corrAccount`}
                label="CorrAccount"
              />
              <InputFieldUI
                required
                dimension="m"
                name={`${name}.payer.recBank.name`}
                label="Bank Name"
              />
            </StyledFieldsBlock>
          </StyledBankContainer>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
