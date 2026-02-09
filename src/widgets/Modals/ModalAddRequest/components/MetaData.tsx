import { StyledDataContainer, StyledDropDown, StyledTDropDown } from "./styled";
import { DateFieldUI, DropDown, InputFieldUI } from "@shared/ui";
import React from "react";

export const MetaData = () => {
  return (
    <StyledDropDown>
      <DropDown
        headerChildren={
          <StyledTDropDown required font="Header/H4">
            Metadata
          </StyledTDropDown>
        }
      >
        <StyledDataContainer>
          <InputFieldUI
            required
            dimension="m"
            name="metadata.uuid"
            label="UUID"
          />
          <DateFieldUI
            required
            dimension="m"
            name="metadata.timestamp"
            label="Timestamp"
            defaultValue={new Date().toString()}
            withTime
          />
          <InputFieldUI
            required
            dimension="m"
            name="metadata.systemCode"
            label="System Code"
          />
        </StyledDataContainer>
      </DropDown>
    </StyledDropDown>
  );
};
