import { StyledDropDown, StyledFieldsBlock, StyledTDropDown } from "./styled";
import { EventType } from "@entities/artemisTipp/types";
import { DateFieldUI, DropDown, InputFieldUI, SelectFieldUI } from "@shared/ui";
import React from "react";

export const BaseData = ({ name }: { name: string }) => {
  return (
    <StyledDropDown>
      <DropDown
        headerChildren={
          <StyledTDropDown required font="Header/H6">
            Base Data
          </StyledTDropDown>
        }
      >
        <StyledFieldsBlock>
          <InputFieldUI
            required
            dimension="m"
            name={`${name}.documentSourceGuid`}
            label="Uuid графика оплат (documentSourceGuid)"
          />
          <DateFieldUI
            required
            dimension="m"
            name={`${name}.documentDateTime`}
            label="Дата и время создания графика оплат (documentDateTime)"
            withTime
          />
          <InputFieldUI
            required
            dimension="m"
            name={`${name}.processingBranchCode`}
            label="Код филиала обработки документа (processingBranchCode)"
          />
          <InputFieldUI
            dimension="m"
            name={`${name}.processingDepartmentCode`}
            label="Код подразделения счета ССК (processingDepartmentCode)"
          />
          <SelectFieldUI
            required
            name={`${name}.eventType`}
            label="Тип события (eventType)"
            placeholder="Выберите тип события..."
            options={Object.entries(EventType).map(([key, val]) => ({
              value: key,
              label: `${val} (${key})`,
            }))}
          />
          <InputFieldUI
            required
            dimension="m"
            name={`${name}.packageSubscriptionId`}
            label="Идентификатор подписки на ПУ (packageSubscriptionId)"
          />
          <DateFieldUI
            required
            dimension="m"
            name={`${name}.packageEventDate`}
            label="Дата и время подключения подписки на ПУ в СУБО ТиПП (packageEventDate)"
            withTime
          />
          <InputFieldUI
            dimension="m"
            type="number"
            name={`${name}.optionSubscriptionId`}
            label="Идентификатор подписки на ДО (optionSubscriptionId)"
          />
          <DateFieldUI
            dimension="m"
            name={`${name}.optionEventDate`}
            label=" Дата-время подключения ДО (optionEventDate)"
            withTime
          />
          <InputFieldUI
            required
            dimension="m"
            name={`${name}.accountNumber`}
            label="Номер счета, по которому оказана услуга (accountNumber)"
          />
        </StyledFieldsBlock>
      </DropDown>
    </StyledDropDown>
  );
};
