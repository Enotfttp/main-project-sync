import { AllFields, MetaData, ModalDataAutoGen } from "./components";
import {
  StyledActions,
  StyledContainer,
  StyledDataContainer,
} from "./ModalAddRequest.styled";
import { validate } from "./validate";
import { Button, T } from "@admiral-ds/react-ui";
import {
  useGetSingleArtemisTipp,
  usePostArtemisTipp,
} from "@entities/artemisTipp/hooks";
import { EventType, IArtemisTipp } from "@entities/artemisTipp/types";
import { useModalManager } from "@features/ModalRouting/useModalManager";
import { Notification } from "@shared/ui";
import { IModalAddRequestParams, TActionTypes } from "@widgets/Modals";
import arrayMutators from "final-form-arrays";
import React, { useRef, useState } from "react";
import { Form } from "react-final-form";

export const ModalAddRequest = ({ id }: IModalAddRequestParams) => {
  const [isOpen, setOpen] = useState(false);
  const [selectedEventType, setSelectedEventType] = useState<
    keyof typeof EventType | undefined
  >("PACKAGE_ACTIVATION");
  const typeAction = useRef<TActionTypes>("fill");
  const indexField = useRef<number>(null);
  const { closeModal } = useModalManager();
  const { data: dataMessage } = useGetSingleArtemisTipp(id, {
    enabled: id !== "new",
  });

  const { mutateAsync } = usePostArtemisTipp();

  const onSubmit = (values: IArtemisTipp) => {
    mutateAsync(values).finally(() => {
      closeModal();
    });
  };

  const onFillFields = () => {
    typeAction.current = "fill";
    setSelectedEventType("PACKAGE_ACTIVATION");
    setOpen(true);
  };

  return (
    <>
      <Form<IArtemisTipp>
        initialValues={dataMessage}
        onSubmit={onSubmit}
        mutators={{ ...arrayMutators }}
        validate={(values) => validate(values, selectedEventType)}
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
                    {selectedEventType && `для ${selectedEventType}`}
                  </T>
                  {/* All Fields Section */}
                  <AllFields
                    setOpen={setOpen}
                    typeAction={typeAction}
                    indexField={indexField}
                    selectedEventType={selectedEventType}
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
