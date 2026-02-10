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
              label="Номер счета списания комиссии (ССК) (accountCode)"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.accountId`}
              label="Код филиала счета (accountId)"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.accountBranchCode`}
              label="Подразделение счета (accountBranchCode)"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.accountDepartmentCode`}
              label="Подразделение счета (accountDepartmentCode)"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.inn`}
              label="ИНН плательщика (inn)"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.kpp`}
              label="КПП плательщика. Для индивидуальных предпринимателей пусто (kpp)"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.name`}
              label="Наименование клиента (name)"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.mdmCode`}
              label="Mdm code Плательщика (mdmCode)"
            />
            <InputFieldUI
              required
              dimension="m"
              name={`${name}.payer.contractId`}
              label="Идентификатор договора (contractId)"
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
                label="БИК банка (BIC)"
              />
              <InputFieldUI
                required
                dimension="m"
                name={`${name}.payer.recBank.corrAccount`}
                label="Корреспондентский счет (corrAccount)"
              />
              <InputFieldUI
                required
                dimension="m"
                name={`${name}.payer.recBank.name`}
                label="Наименование Банка (name)"
              />
            </StyledFieldsBlock>
          </StyledBankContainer>
        </DropDown>
      </StyledDropDown>
    </StyledSubContainer>
  );
};
