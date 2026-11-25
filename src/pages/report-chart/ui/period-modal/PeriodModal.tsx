import { Button } from "@admiral-ds/react-ui";
import { Modal } from "@features/modal";
import {
  DATE_RANGE_SEPARATOR,
  parseIsoDate,
  validateReceiptDate,
} from "@shared/lib";
import { DateFieldUI } from "@shared/ui";
import { Form } from "react-final-form";

type TPeriodForm = {
  period?: string | null;
};

interface IProps {
  onClose(): void;
  onConfirm(period: { dateFrom: IsoDate; dateTo: IsoDate }): void;
}

export const PeriodModal = ({ onClose, onConfirm }: IProps) => (
  <Form<TPeriodForm>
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
      const period = validateReceiptDate(values.period);
      return period ? { period } : {};
    }}
  >
    {({ handleSubmit, hasValidationErrors, form }) => (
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
              disabled={hasValidationErrors}
              onClick={() => form.submit()}
            >
              Показать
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
        <form onSubmit={handleSubmit}>
          <DateFieldUI
            name="period"
            label="Период документов"
            type="date-range"
            required
            dimension="m"
          />
        </form>
      </Modal>
    )}
  </Form>
);
