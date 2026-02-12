import {
  StyledDropDown,
  StyledScheduleContainer,
  StyledScheduleContainerBtn,
  StyledScheduleContainerFields,
  StyledTDropDown,
} from "./PaymentScheduleData.styled";
import { Button } from "@admiral-ds/react-ui";
import { renderField } from "@features/Fields/RenderFields";
import { RenderField } from "@features/Fields/RenderFields.types";
import { DropDown } from "@shared/ui";
import { comcMessageFields } from "@widgets/Modals/ModalAddRequest/components/AllFields/fields";
import { EMPTY_COMC_MESSAGE } from "@widgets/Modals/ModalAddRequest/utils";
import React from "react";
import { FieldArray } from "react-final-form-arrays";

export const PaymentScheduleData = ({ name }: { name: string }) => {
  return (
    <FieldArray name={`${name}.paymentSchedule`}>
      {({ fields: scheduleFields }) => (
        <>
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
                  {Object.entries(comcMessageFields(scheduleName)).map(
                    ([key, val]) => {
                      if (key !== "paymentSchedule") return;
                      return (
                        <StyledScheduleContainerFields
                          key={`${scheduleName}-${scheduleIndex}`}
                        >
                          {Object.values(val.includeField!).map((includeVal) =>
                            renderField(includeVal as RenderField),
                          )}
                        </StyledScheduleContainerFields>
                      );
                    },
                  )}
                  {scheduleFields.length && scheduleFields?.length > 1 && (
                    <StyledScheduleContainerBtn>
                      <Button
                        type="button"
                        dimension="s"
                        appearance="secondary"
                        onClick={() => scheduleFields.remove(scheduleIndex)}
                      >
                        Удалить
                      </Button>
                    </StyledScheduleContainerBtn>
                  )}
                </StyledScheduleContainer>
              ))}
              <Button
                type="button"
                dimension="s"
                appearance="primary"
                onClick={() =>
                  scheduleFields.push(
                    EMPTY_COMC_MESSAGE.comcMessages.paymentSchedule[0],
                  )
                }
              >
                Добавить период
              </Button>
            </DropDown>
          </StyledDropDown>
        </>
      )}
    </FieldArray>
  );
};
