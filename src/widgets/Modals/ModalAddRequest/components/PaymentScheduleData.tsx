import {
  StyledDropDown,
  StyledScheduleContainer,
  StyledSubContainer,
  StyledTDropDown,
} from "./styled";
import { Button } from "@admiral-ds/react-ui";
import { DropDown, InputFieldUI } from "@shared/ui";
import { EMPTY_COMC_MESSAGE } from "@widgets/Modals/ModalAddRequest/utils";
import React from "react";
import { FieldArray } from "react-final-form-arrays";

export const PaymentScheduleData = ({ name }: { name: string }) => {
  return (
    <FieldArray name={`${name}.paymentSchedule`}>
      {({ fields: scheduleFields }) => (
        <StyledSubContainer>
          <StyledDropDown>
            <DropDown
              headerChildren={
                <StyledTDropDown required font="Header/H6">
                  Payment Schedule ({scheduleFields.length})
                </StyledTDropDown>
              }
            >
              {scheduleFields.map((scheduleName, scheduleIndex) => (
                <StyledScheduleContainer
                  key={`${scheduleName}-${scheduleIndex}`}
                >
                  <InputFieldUI
                    required
                    dimension="s"
                    name={`${scheduleName}.startDate`}
                    label="Start Date"
                  />
                  <InputFieldUI
                    required
                    dimension="s"
                    name={`${scheduleName}.endDate`}
                    label="End Date"
                  />
                  <InputFieldUI
                    required
                    dimension="s"
                    name={`${scheduleName}.amount`}
                    label="Amount"
                    type="number"
                  />
                  {scheduleFields.length && scheduleFields?.length > 1 && (
                    <Button
                      type="button"
                      dimension="s"
                      appearance="secondary"
                      onClick={() => scheduleFields.remove(scheduleIndex)}
                    >
                      ×
                    </Button>
                  )}
                </StyledScheduleContainer>
              ))}
              <Button
                type="button"
                dimension="s"
                appearance="primary"
                onClick={() =>
                  scheduleFields.push(EMPTY_COMC_MESSAGE.paymentSchedule)
                }
              >
                Добавить период
              </Button>
            </DropDown>
          </StyledDropDown>
        </StyledSubContainer>
      )}
    </FieldArray>
  );
};
