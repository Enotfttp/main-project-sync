import { getDocumentFullInfoFields } from "./fields";
import { StyledBtnBlock, StyledFieldsBlock } from "./ModalDocument.styled";
import { IModalDocumentParams } from "./ModalDocument.types";
import { validate } from "./validate";
import { Button } from "@admiral-ds/react-ui";
import {
  type DocumentFullInfoDto,
  getGetDocumentsQueryKey,
  useGetDocument,
  usePatchResetDocumentDates,
} from "@entities/document";
import { renderField } from "@features/Fields/RenderFields.tsx";
import { useModalManager } from "@features/ModalRouting/useModalManager";
import { useQueryClient } from "@tanstack/react-query";
import arrayMutators from "final-form-arrays";
import React from "react";
import { Form } from "react-final-form";

const test = {
  id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  documentSourceGuid: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
  payerAccountCode: "40702810000000001234",
  priority: 100,
  eventType: "PACKAGE_ACTIVATION",
  status: "DELIVERED",
  orderStatus: "ACCEPTED",
  docType: "PT_COM",
  vkus: "VKUS001",
  vkusPattern: "PT_*",
  nameTs: "Пакет комиссий Базовый",
  amountFullCur: 15000.5,
  amountCur: 15000.5,
  vatDocumentVatRate: 20,
  vatDocumentAmountNdsCur: 2500.08,
  documentDate: "2025-03-01",
  processEndDate: "2025-12-31",
  processAccDate: "2025-03-15",
  executionDateTime: "2025-03-10T14:30:00.000Z",
  availableAt: "2025-03-10T12:00:00.000Z",
  paramsPkgQueueCompleteDate: "2025-03-10T13:00:00.000Z",
};

export const ModalDocument = ({ id }: IModalDocumentParams) => {
  const queryClient = useQueryClient();
  const { closeModal } = useModalManager();

  const { data: dataDocument } = useGetDocument(id);
  const { mutateAsync } = usePatchResetDocumentDates({
    mutation: {
      onSuccess: () =>
        queryClient.invalidateQueries({
          queryKey: getGetDocumentsQueryKey(),
        }),
    },
  });

  const onSubmit = (values: DocumentFullInfoDto) => {
    mutateAsync({ params: values }).finally(() => {
      closeModal();
    });
  };

  return (
    <Form<DocumentFullInfoDto>
      initialValues={dataDocument}
      onSubmit={onSubmit}
      mutators={{ ...arrayMutators }}
      validate={validate}
    >
      {({
        handleSubmit,
        values = {},
        invalid,
        hasValidationErrors,
        submitting,
      }) => {
        return (
          <form onSubmit={handleSubmit}>
            <StyledFieldsBlock>
              {getDocumentFullInfoFields().map((field) => (
                <div key={field.id}>{renderField(field)}</div>
              ))}
            </StyledFieldsBlock>
            <StyledBtnBlock>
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
            </StyledBtnBlock>
          </form>
        );
      }}
    </Form>
  );
};
