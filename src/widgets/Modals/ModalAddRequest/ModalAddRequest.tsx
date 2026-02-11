import {
  BaseData,
  MessageData,
  MetaData,
  ModalDataAutoGen,
  NewPackageData,
  OptionsData,
  PackageData,
  PayerData,
  PaymentScheduleData,
  ProcessDocData,
  UtilityData,
  VatDocumentData,
} from "./components";
import {
  StyledActions,
  StyledAddActions,
  StyledBlockBtnContainer,
  StyledContainer,
  StyledDataContainer,
  StyledMessageContainer,
} from "./ModalAddRequest.styled";
import { IModalAddRequestParams, TActionTypes } from "./ModalAddRequest.types";
import { EMPTY_COMC_MESSAGE } from "./utils";
import { validate } from "./validate";
import { Button, T } from "@admiral-ds/react-ui";
import {
  useGetSingleArtemisTipp,
  usePostArtemisTipp,
} from "@entities/artemisTipp/hooks";
import { IArtemisTipp } from "@entities/artemisTipp/types";
import { Notification } from "@shared/ui";
import arrayMutators from "final-form-arrays";
import React, { Fragment, useRef, useState } from "react";
import { Form } from "react-final-form";
import { FieldArray } from "react-final-form-arrays";

export const ModalAddRequest = ({ id }: IModalAddRequestParams) => {
  const [isOpen, setOpen] = useState(false);
  const typeAction = useRef<TActionTypes>("fill");
  const indexField = useRef<number>(null);
  const { data: dataMessage } = useGetSingleArtemisTipp(id, {
    enabled: id !== "new",
  });

  const { mutateAsync } = usePostArtemisTipp();

  const onSubmit = (values: IArtemisTipp) => {
    mutateAsync(values);
  };

  const onFillFieldsComcMessage = (index: number) => {
    indexField.current = index;
    typeAction.current = "fill-comsMessages";
    setOpen(true);
  };

  const onFillFields = () => {
    typeAction.current = "fill";
    setOpen(true);
  };

  const onAutoGenFields = () => {
    typeAction.current = "message";
    setOpen(true);
  };

  return (
    <>
      <Form<IArtemisTipp>
        initialValues={dataMessage}
        onSubmit={onSubmit}
        mutators={{ ...arrayMutators }}
        validate={validate}
      >
        {({
          handleSubmit,
          form,
          submitError,
          values = {} as IArtemisTipp,
          pristine,
          invalid,
          hasValidationErrors,
          submitting,
        }) => {
          return (
            <form onSubmit={handleSubmit}>
              <ModalDataAutoGen
                isOpen={isOpen}
                setOpen={setOpen}
                typeAction={typeAction.current}
                indexField={indexField?.current}
              />
              <StyledContainer>
                {submitError && (
                  <Notification
                    displayStatusIcon
                    status="error"
                    title="Ошибка"
                    body={submitError}
                  />
                )}

                {/* Metadata Section */}
                <MetaData />

                {/* COMC Messages Section */}
                <StyledDataContainer>
                  <T font="Header/H4">
                    COMC Messages ({values.comcMessages?.length || 0})
                  </T>

                  <FieldArray name="comcMessages">
                    {({ fields }) => {
                      return (
                        <>
                          {/* Отображаем существующие сообщения */}
                          {fields.map((name, index) => (
                            <Fragment key={`${name}-${index}`}>
                              <StyledMessageContainer>
                                <StyledBlockBtnContainer>
                                  <T font="Header/H4">Message №{index + 1} </T>
                                  <div>
                                    <Button
                                      type="button"
                                      dimension="s"
                                      appearance="secondary"
                                      onClick={() => fields.remove(index)}
                                    >
                                      Удалить
                                    </Button>
                                    <Button
                                      type="button"
                                      dimension="s"
                                      appearance="secondary"
                                      onClick={() =>
                                        onFillFieldsComcMessage(index)
                                      }
                                    >
                                      Заполнить все поля
                                    </Button>
                                  </div>
                                </StyledBlockBtnContainer>

                                {/* Базовые поля сообщения */}
                                <BaseData name={name} />

                                {/* Message Data*/}
                                <MessageData name={name} />

                                {/* Package Data */}
                                <PackageData name={name} />

                                {/* New Package Data */}
                                <NewPackageData name={name} />

                                {/* Option Information */}
                                <OptionsData name={name} />

                                {/* Payer Information */}
                                <PayerData name={name} />

                                {/* Utility Information */}
                                <UtilityData name={name} />

                                {/* VatDocument Information */}
                                <VatDocumentData name={name} />

                                {/* ProcessDoc Information */}
                                <ProcessDocData name={name} />

                                {/* Payment Schedule */}
                                <PaymentScheduleData name={name} />
                              </StyledMessageContainer>
                            </Fragment>
                          ))}

                          {/* Кнопка добавления нового сообщения */}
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
                              onClick={() =>
                                fields.push(EMPTY_COMC_MESSAGE.comcMessages)
                              }
                            >
                              Добавить новое сообщение
                            </Button>
                          </StyledAddActions>
                        </>
                      );
                    }}
                  </FieldArray>
                </StyledDataContainer>
                <StyledActions>
                  <Button
                    dimension="s"
                    onClick={() => {
                      const comcMessagesCount =
                        values.comcMessages?.length || 0;

                      for (let i = comcMessagesCount - 1; i >= 0; i--) {
                        form.mutators.remove("comcMessages", i);
                      }

                      form.reset();
                    }}
                    appearance="secondary"
                    type="button"
                  >
                    Сбросить
                  </Button>
                  <Button
                    dimension="s"
                    onClick={onFillFields}
                    appearance="secondary"
                    type="button"
                  >
                    Заполнить все поля
                  </Button>
                  <Button
                    dimension="s"
                    type="submit"
                    appearance="primary"
                    disabled={
                      pristine || invalid || hasValidationErrors || submitting
                    }
                  >
                    Создать
                  </Button>
                </StyledActions>
              </StyledContainer>
            </form>
          );
        }}
      </Form>
    </>
  );
};
