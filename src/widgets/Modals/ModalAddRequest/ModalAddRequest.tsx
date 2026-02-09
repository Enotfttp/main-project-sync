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
  StyledBlockBnDelete,
  StyledContainer,
  StyledDataContainer,
  StyledMessageContainer,
} from "./ModalAddRequest.styled";
import { IParams } from "./ModalAddRequest.types";
import { EMPTY_COMC_MESSAGE } from "./utils";
import { Button, T } from "@admiral-ds/react-ui";
import { useGetSingleArtemisTipp } from "@entities/artemisTipp/hooks";
import { IArtemisTipp } from "@entities/artemisTipp/types";
import { Notification } from "@shared/ui";
import arrayMutators from "final-form-arrays";
import React, { Fragment } from "react";
import { Form } from "react-final-form";
import { FieldArray } from "react-final-form-arrays";

export const ModalAddRequest = ({ id }: IParams) => {
  const { data: dataMessage } = useGetSingleArtemisTipp(id, {
    enabled: id !== "new",
  });

  // Используем TEST_DATA или данные из API

  const onSubmit = (values: IArtemisTipp) => {
    console.log("Submitted values: ", values);
  };

  return (
    <>
      <Form<IArtemisTipp>
        initialValues={dataMessage}
        onSubmit={onSubmit}
        mutators={{ ...arrayMutators }}
      >
        {({
          handleSubmit,
          errors,
          form,
          submitError,
          values = {} as IArtemisTipp,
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
                                <StyledBlockBnDelete>
                                  <T font="Header/H4">Message #{index + 1} </T>
                                  <Button
                                    type="button"
                                    dimension="s"
                                    appearance="secondary"
                                    onClick={() => fields.remove(index)}
                                  >
                                    Удалить
                                  </Button>
                                </StyledBlockBnDelete>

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
                              type="button"
                              dimension="s"
                              appearance="primary"
                              onClick={() => fields.push(EMPTY_COMC_MESSAGE)}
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
                    onClick={() => form.reset()}
                    appearance="secondary"
                    type="button"
                  >
                    Сбросить
                  </Button>
                  <Button dimension="s" type="submit" appearance="primary">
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
