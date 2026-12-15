import { Button } from "@admiral-ds/react-ui";
import { Modal } from "@features/modal";
import {
  DATE_RANGE_SEPARATOR,
  parseIsoDate,
  validateReceiptDate,
} from "@shared/lib";
import { DateFieldUI } from "@shared/ui";
import { type MutableRefObject, useEffect, useMemo, useRef } from "react";
import { Form, type FormRenderProps, useForm } from "react-final-form";

const EMPTY_PERIOD_DATE = "Пожалуйста укажите дату для выборки данных";

type TPeriodForm = {
  period?: string | null;
};

interface IProps {
  onClose(): void;
  onConfirm(period: { dateFrom: IsoDate; dateTo: IsoDate }): void;
}

const periodError = (value?: string | null) => {
  if (!value) return EMPTY_PERIOD_DATE;
  return validateReceiptDate(value);
};

const ClearErrorOnEdit = ({
  revealError,
}: {
  revealError: MutableRefObject<boolean>;
}) => {
  const form = useForm<TPeriodForm>();

  useEffect(() => {
    let period = form.getState().values.period;

    return form.subscribe(
      ({ values }) => {
        if (values.period === period) return;

        period = values.period;
        if (!revealError.current) return;

        revealError.current = false;
        form.mutators.revalidate();
      },
      { values: true },
    );
  }, [form, revealError]);

  return null;
};

export const PeriodModal = ({ onClose, onConfirm }: IProps) => {
  const revealError = useRef(false);
  const mutators = useMemo(() => ({ revalidate: () => undefined }), []);

  const revealAndSubmit = (form: FormRenderProps<TPeriodForm>["form"]) => {
    revealError.current = true;
    form.mutators.revalidate();
    form.submit();
  };

  return (
    <Form<TPeriodForm>
      mutators={mutators}
      onSubmit={(values) => {
        const [dateFrom, dateTo] = (values.period ?? "").split(
          DATE_RANGE_SEPARATOR,
        );
        if (!parseIsoDate(dateFrom) || !parseIsoDate(dateTo)) return;

        onConfirm({
          dateFrom: dateFrom as IsoDate,
          dateTo: dateTo as IsoDate,
        });
      }}
      validate={(values) => {
        if (!revealError.current) return {};

        const period = periodError(values.period);
        return period ? { period } : {};
      }}
    >
      {({ form }) => (
        <Modal
          isOpen
          onClose={onClose}
          dimension="m"
          title="Выбор периода документов"
          actions={
            <>
              <Button
                type="button"
                appearance="primary"
                dimension="m"
                onClick={() => revealAndSubmit(form)}
              >
                Получить отчёт
              </Button>
              <Button
                type="button"
                appearance="secondary"
                dimension="m"
                onClick={onClose}
              >
                Отмена
              </Button>
            </>
          }
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              revealAndSubmit(form);
            }}
            onInputCapture={() => {
              if (!revealError.current) return;

              revealError.current = false;
              form.mutators.revalidate();
            }}
          >
            <ClearErrorOnEdit revealError={revealError} />
            <DateFieldUI
              name="period"
              label="Даты выборки документов"
              type="date-range"
              dimension="m"
            />
          </form>
        </Modal>
      )}
    </Form>
  );
};
