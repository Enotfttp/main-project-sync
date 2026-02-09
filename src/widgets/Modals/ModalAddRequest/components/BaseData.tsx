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
            label="Document Source GUID"
          />
          <DateFieldUI
            required
            dimension="m"
            name={`${name}.documentDateTime`}
            label="DocumentDateTime"
            withTime
          />
          <InputFieldUI
            required
            dimension="m"
            name={`${name}.processingBranchCode`}
            label="Branch Code"
          />
          <InputFieldUI
            dimension="m"
            name={`${name}.processingDepartmentCode`}
            label="Department Code"
          />
          <SelectFieldUI
            required
            name={`${name}.eventType`}
            label="Event Type"
            placeholder="Choose event type..."
            options={Object.entries(EventType).map(([key, val]) => ({
              value: key,
              label: val,
            }))}
          />
          <InputFieldUI
            required
            dimension="m"
            name={`${name}.packageSubscriptionId`}
            label="PackageSubscriptionId"
          />
          <DateFieldUI
            required
            dimension="m"
            name={`${name}.packageEventDate`}
            label="PackageEventDate"
            withTime
          />
          <InputFieldUI
            dimension="m"
            type="number"
            name={`${name}.optionSubscriptionId`}
            label="OptionSubscriptionId"
          />
          <DateFieldUI
            dimension="m"
            name={`${name}.optionEventDate`}
            label="OptionEventDate"
            withTime
          />
          <InputFieldUI
            required
            dimension="m"
            name={`${name}.accountNumber`}
            label="AccountNumber"
          />
        </StyledFieldsBlock>
      </DropDown>
    </StyledDropDown>
  );
};
