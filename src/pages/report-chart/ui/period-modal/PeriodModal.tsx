import { Button } from "@admiral-ds/react-ui";
import { Modal } from "@features/modal";
import {
  DATE_RANGE_SEPARATOR,
  parseIsoDate,
  validateReceiptDate,
} from "@shared/lib";
import { DateFieldUI } from "@shared/ui";
import type { Mutator } from "final-form";
import { useEffect, useMemo } from "react";
import { Form, useForm } from "react-final-form";

const EMPTY_PERIOD_DATE = "Пожалуйста, укажите дату для выборки данных";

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

const hidePeriodError: Mutator<TPeriodForm> = (_args, state) => {
  const field = state.fields.period;
  if (field) field.touched = false;
};

const HideErrorOnEdit = () => {
  const form = useForm<TPeriodForm>();

  useEffect(() => {
    let period = form.getState().values.period;

    return form.subscribe(
      ({ values }) => {
        if (values.period === period) return;

        period = values.period;
        if (!form.getFieldState("period")?.touched) return;

        form.mutators.hidePeriodError();
      },
      { values: true },
    );
  }, [form]);

  return null;
};

export const PeriodModal = ({ onClose, onConfirm }: IProps) => {
  const mutators = useMemo(() => ({ hidePeriodError }), []);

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
        const period = periodError(values.period);
        return period ? { period } : {};
      }}
    >
      {({ handleSubmit, form }) => (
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
                onClick={() => form.submit()}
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
            onSubmit={handleSubmit}
            onInputCapture={() => {
              if (!form.getFieldState("period")?.touched) return;

              form.mutators.hidePeriodError();
            }}
          >
            <HideErrorOnEdit />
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
