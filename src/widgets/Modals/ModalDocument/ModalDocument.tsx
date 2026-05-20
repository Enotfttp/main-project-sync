import { getDocumentFullInfoFields } from "./fields";
import { StyledBtnBlock, StyledFieldsBlock } from "./ModalDocument.styled";
import { Button, Tooltip } from "@admiral-ds/react-ui";
import {
  type DocumentFullInfoDto,
  getGetDocumentsQueryKey,
  useGetDocument,
  usePatchResetDocumentDates,
} from "@entities/document";
import { renderField } from "@features/Fields/RenderFields";
import { useModalManager } from "@features/ModalRouting/useModalManager";
import { toLocalISOString } from "@shared/utils/utils";
import { useQueryClient } from "@tanstack/react-query";
import { IModalDocumentParams } from "@widgets/Modals";
import type { FormApi } from "final-form";
import arrayMutators from "final-form-arrays";
import React from "react";
import { Form } from "react-final-form";

export const ModalDocument = ({ id }: IModalDocumentParams) => {
  const btnRef = React.useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = React.useState(false);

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
    const rawDate = values?.documentDate;
    let formattedDate = rawDate;

    if (rawDate && rawDate?.includes(".")) {
      const [day, month, year] = rawDate.split(".");
      formattedDate = `${year}-${month}-${day}`;
    }

    mutateAsync({
      data: {
        documentId: id,
        documentDate: formattedDate,
        availableAt: values.availableAt,
        paramsPkgQueueCompleteDate: values.paramsPkgQueueCompleteDate,
      },
    }).finally(() => {
      closeModal();
    });
  };

  const handleSetTime = (form: FormApi<DocumentFullInfoDto>) => {
    const currentDate = new Date();

    form.change(
      "documentDate",
      currentDate.toLocaleDateString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    );
    form.change("availableAt", toLocalISOString(currentDate));
    form.change("paramsPkgQueueCompleteDate", toLocalISOString(currentDate));
  };

  return (
    <Form<DocumentFullInfoDto>
      initialValues={dataDocument}
      onSubmit={onSubmit}
      mutators={{ ...arrayMutators }}
    >
      {({ handleSubmit, form }) => {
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
                appearance="secondary"
                ref={btnRef}
                onMouseLeave={() => setVisible(false)}
                onMouseMove={() => setVisible(true)}
                onClick={() => handleSetTime(form)}
              >
                Поставить текущие даты
              </Button>
              {visible && (
                <Tooltip
                  dimension="m"
                  targetElement={btnRef.current}
                  renderContent={() =>
                    `Ставить текущую дату на поля documentDate, availableAt, paramsPkgQueueCompleteDate`
                  }
                  style={{ minWidth: "200px", maxWidth: "300px" }}
                  tooltipPosition="top"
                />
              )}
              <Button dimension="s" type="submit" appearance="primary">
                Отправить
              </Button>
            </StyledBtnBlock>
          </form>
        );
      }}
    </Form>
  );
};
