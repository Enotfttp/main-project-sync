import { AllFields, MetaData, ModalDataAutoGen } from "./components";
import {
  StyledActions,
  StyledContainer,
  StyledDataContainer,
} from "./ModalAddRequest.styled";
import { validate } from "./validate";
import { Button, T } from "@admiral-ds/react-ui";
import {
  getGetReceiveMessagesRequestQueryKey,
  useGetReceiveMessageRequest,
} from "@entities/artemis-ticket-response-messages";
import {
  ComcRequestContentDtoEventType,
  IncomingMessageDto,
  usePostTippRequest,
} from "@entities/artemis-tipp-incoming-messages";
import { useModalManager } from "@features/ModalRouting/useModalManager";
import { Notification } from "@shared/ui";
import { useQueryClient } from "@tanstack/react-query";
import { IModalAddRequestParams, TActionTypes } from "@widgets/Modals";
import arrayMutators from "final-form-arrays";
import React, { useRef, useState } from "react";
import { Form } from "react-final-form";
import { json } from "stream/consumers";

export const ModalAddRequest = ({ id }: IModalAddRequestParams) => {
  const queryClient = useQueryClient();

  const [isOpen, setOpen] = useState(false);
  const [selectedEventType, setSelectedEventType] = useState<
    ComcRequestContentDtoEventType | undefined
  >(undefined);
  const typeAction = useRef<TActionTypes>("fill");
  const indexField = useRef<number>(null);
  const { closeModal, isModalOpen } = useModalManager();
  const { data: dataMessage } = useGetReceiveMessageRequest(id, {
    query: {
      enabled: id !== "new",
    },
  });

  const { mutateAsync } = usePostTippRequest({
    mutation: {
      onSuccess: () =>
        queryClient.invalidateQueries({
          queryKey: getGetReceiveMessagesRequestQueryKey(),
        }),
    },
  });

  const onSubmit = (values: IncomingMessageDto) => {
    mutateAsync({ data: values }).finally(() => {
      closeModal();
    });
  };

  const onFillFields = () => {
    typeAction.current = "fill";
    setOpen(true);
  };

  return (
    <>
      <Form<IncomingMessageDto>
        initialValues={dataMessage}
        onSubmit={onSubmit}
        mutators={{ ...arrayMutators }}
        validate={(values) => validate(values, selectedEventType)}
      >
        {({
          handleSubmit,
          form,
          submitError,
          values = {} as IncomingMessageDto,
          invalid,
          hasValidationErrors,
          submitting,
        }) => {
          return (
            <form onSubmit={handleSubmit}>
              <ModalDataAutoGen
                isOpen={isOpen}
                setOpen={setOpen}
                selectedEventType={selectedEventType}
                setSelectedEventType={setSelectedEventType}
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
                    COMC Messages ({values.comcMessages?.length || 0}){" "}
                    {!isModalOpen && `для ${selectedEventType}`}
                  </T>
                  {/* All Fields Section */}
                  <AllFields
                    setOpen={setOpen}
                    typeAction={typeAction}
                    indexField={indexField}
                    setSelectedEventType={setSelectedEventType}
                  />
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
                      setSelectedEventType(undefined);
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
                      invalid ||
                      hasValidationErrors ||
                      submitting ||
                      !Object.keys(values).length
                    }
                  >
                    Отправить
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
