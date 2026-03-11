import {
  StyledAddActions,
  StyledBlockBtnContainer,
  StyledDropDown,
  StyledFieldsBlock,
  StyledMessageContainer,
  StyledTDropDown,
} from "./AllFields.styled";
import { requiredFieldsFromEventType } from "./fields";
import { Button, T } from "@admiral-ds/react-ui";
import {
  ComcRequestContentDto,
  ComcRequestContentDtoEventType,
} from "@entities/artemis-tipp-incoming-messages";
import { renderField } from "@features/Fields/RenderFields";
import { RenderField } from "@features/Fields/RenderFields.types";
import { DropDown } from "@shared/ui";
import { TActionTypes } from "@widgets/Modals";
import {
  PaymentScheduleData,
  PaymentSchedulesData,
} from "@widgets/Modals/ModalAddRequest/components";
import { EMPTY_COMC_MESSAGE } from "@widgets/Modals/ModalAddRequest/utils";
import React, { FC } from "react";
import { FieldArray, FieldArrayRenderProps } from "react-final-form-arrays";

interface IProps {
  setOpen(isOpen: boolean): void;
  typeAction: React.RefObject<TActionTypes>;
  indexField: React.RefObject<number | null>;
  setSelectedEventType(
    selectedEventType: ComcRequestContentDtoEventType | undefined,
  ): void;
}

export const AllFields: FC<IProps> = ({
  setOpen,
  typeAction,
  indexField,
  setSelectedEventType,
}) => {
  const onFillFieldsComcMessage = (index: number) => {
    indexField.current = index;
    typeAction.current = "fill-comsMessages";
    setOpen(true);
  };

  const onAutoGenFields = () => {
    typeAction.current = "message";
    setOpen(true);
  };

  const onAddNewMessage = (
    fields: FieldArrayRenderProps<ComcRequestContentDto, HTMLElement>["fields"],
  ) => {
    fields.push(EMPTY_COMC_MESSAGE.comcMessages);
    setSelectedEventType(undefined);
  };

  const onRemoveMessage = (
    fields: FieldArrayRenderProps<ComcRequestContentDto, HTMLElement>["fields"],
    index: number,
  ) => {
    fields.remove(index);
    setSelectedEventType(undefined);
  };

  return (
    <FieldArray name="comcMessages">
      {({ fields }) => (
        <>
          {fields.map((name, index) => (
            <StyledMessageContainer key={`${name}-${index}`}>
              <StyledBlockBtnContainer>
                <T font="Header/H4">
                  Message №{index + 1} для {fields.value[index].eventType}
                </T>
                <div>
                  <Button
                    type="button"
                    dimension="s"
                    appearance="secondary"
                    onClick={() => onRemoveMessage(fields, index)}
                  >
                    Удалить
                  </Button>
                  <Button
                    type="button"
                    dimension="s"
                    appearance="secondary"
                    onClick={() => onFillFieldsComcMessage(index)}
                  >
                    Заполнить все поля
                  </Button>
                </div>
              </StyledBlockBtnContainer>

              {/*Base Data*/}
              <StyledDropDown>
                <DropDown
                  headerChildren={
                    <StyledTDropDown required font="Header/H6">
                      Base Data
                    </StyledTDropDown>
                  }
                >
                  <StyledFieldsBlock>
                    {Object.values(
                      requiredFieldsFromEventType(
                        name,
                        fields.value[index].eventType,
                      ),
                    ).map((val) => renderField(val as RenderField))}
                  </StyledFieldsBlock>
                </DropDown>
              </StyledDropDown>

              {/*Includes Field*/}
              {Object.entries(
                requiredFieldsFromEventType(
                  name,
                  fields.value[index].eventType,
                ),
              ).map(([key, val]) => {
                if (key === "paymentSchedule") return;
                if (!val?.includeField) return;
                return (
                  <StyledDropDown key={key}>
                    <DropDown
                      headerChildren={
                        <StyledTDropDown
                          required={val.required}
                          font="Header/H6"
                        >
                          {val.title}
                        </StyledTDropDown>
                      }
                    >
                      <StyledFieldsBlock>
                        {Object.values(val?.includeField).map((includeVal) =>
                          renderField(includeVal as RenderField),
                        )}
                      </StyledFieldsBlock>
                    </DropDown>
                  </StyledDropDown>
                );
              })}

              {/*Payment Schedule*/}
              {requiredFieldsFromEventType(name, fields.value[index].eventType)[
                "paymentSchedule"
              ] && <PaymentScheduleData name={name} />}

              {/*Payment Schedules*/}
              {requiredFieldsFromEventType(name, fields.value[index].eventType)[
                "paymentSchedules"
              ] && <PaymentSchedulesData name={name} />}
            </StyledMessageContainer>
          ))}
          <StyledAddActions>
            <Button
              dimension="s"
              type="button"
              appearance="secondary"
              onClick={onAutoGenFields}
            >
              Автогенерация сообщения
            </Button>
            <Button
              type="button"
              dimension="s"
              appearance="primary"
              onClick={() => onAddNewMessage(fields)}
            >
              Добавить новое сообщение
            </Button>
          </StyledAddActions>
        </>
      )}
    </FieldArray>
  );
};
