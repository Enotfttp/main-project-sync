import {
  BaseData,
  MessageData,
  MetaData,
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
import { IModalAddRequestParams } from "./ModalAddRequest.types";
import { autoFillForm, EMPTY_COMC_MESSAGE, generateMock } from "./utils";
import { validate } from "./validate";
import { Button, T } from "@admiral-ds/react-ui";
import {
  useGetSingleArtemisTipp,
  usePostArtemisTipp,
} from "@entities/artemisTipp/hooks";
import { IArtemisTipp, IComcMessages } from "@entities/artemisTipp/types";
import { Notification } from "@shared/ui";
import type { FormApi } from "final-form";
import arrayMutators from "final-form-arrays";
import React, { Fragment } from "react";
import { Form } from "react-final-form";
import { FieldArray, FieldArrayRenderProps } from "react-final-form-arrays";

export const ModalAddRequest = ({ id }: IModalAddRequestParams) => {
  const { data: dataMessage } = useGetSingleArtemisTipp(id, {
    enabled: id === "new",
  });

  const { mutateAsync } = usePostArtemisTipp();

  const onSubmit = (values: IArtemisTipp) => {
    mutateAsync(values);
  };

  const onFillFieldsComcMessage = (
    fields: FieldArrayRenderProps<IComcMessages, HTMLElement>["fields"],
    index: number,
  ) => {
    const currentMessage = fields.value[index] || {};
    const result = autoFillForm({ comcMessages: currentMessage });

    fields.update(index, result.comcMessages);
  };

  const onFillFields = (form: FormApi<IArtemisTipp>, values: IArtemisTipp) => {
    const currentMessage = values.comcMessages || {};
    const currentMetadata = values.metadata || {};

    if (!currentMessage?.length) {
      const resultComcMessages = generateMock().comcMessages;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      form.change("comcMessages[0]" as any, {
        ...resultComcMessages,
      });
    } else {
      currentMessage.forEach((value, index) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        form.change(`comcMessages[${index}]` as any, {
          ...autoFillForm({ comcMessages: value }).comcMessages,
        });
      });
    }

    const resultMetadata = autoFillForm({ metadata: currentMetadata }).metadata;

    form.change("metadata", {
      ...resultMetadata,
    });
  };

  const onAutoGenFields = (
    fields: FieldArrayRenderProps<IComcMessages, HTMLElement>["fields"],
  ) => {
    const mewMock = generateMock();

    fields.push(mewMock.comcMessages);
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
                                      onClick={() => {
                                        onFillFieldsComcMessage(fields, index);
                                      }}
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
                              onClick={() => {
                                onAutoGenFields(fields);
                              }}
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
                      // 1. Сначала очищаем текущие значения через мутаторы
                      const comcMessagesCount =
                        values.comcMessages?.length || 0;

                      // Удаляем все существующие сообщения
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
                    onClick={() => onFillFields(form, values)}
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
