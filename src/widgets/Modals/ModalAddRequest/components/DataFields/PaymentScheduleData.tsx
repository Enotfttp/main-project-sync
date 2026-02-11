import {
  StyledDropDown,
  StyledScheduleContainer,
  StyledScheduleContainerBtn,
  StyledScheduleContainerFields,
  StyledSubContainer,
  StyledTDropDown,
} from "./styled";
import { Button } from "@admiral-ds/react-ui";
import { DateFieldUI, DropDown, InputFieldUI } from "@shared/ui";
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
                  <StyledScheduleContainerFields>
                    <InputFieldUI
                      required
                      dimension="s"
                      name={`${scheduleName}.id`}
                      label="Uuid периода действия (id)"
                    />
                    <DateFieldUI
                      required
                      dimension="s"
                      name={`${scheduleName}.startDate`}
                      label="Дата начала периода действия (startDate)"
                      withTime
                    />
                    <DateFieldUI
                      required
                      dimension="s"
                      name={`${scheduleName}.endDate`}
                      label="Дата окончания периода действия (endDate)"
                      withTime
                    />
                    <InputFieldUI
                      required
                      dimension="s"
                      name={`${scheduleName}.amount`}
                      label="Сумма начисления в валюте (amount)"
                      type="number"
                    />
                    <InputFieldUI
                      required
                      dimension="s"
                      name={`${scheduleName}.additionalAmount`}
                      label="Сумма доначисления в валюте (additionalAmount)"
                      type="number"
                    />
                  </StyledScheduleContainerFields>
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
        </StyledSubContainer>
      )}
    </FieldArray>
  );
};
