import { FC } from "react";

interface IProps {
  onClose(): void;
  onConfirm(period: { dateFrom: IsoDate; dateTo: IsoDate }): void;
}

export const PeriodModal: FC<IProps> = ({ onClose, onConfirm }) => {
  return <>PeriodModal</>;
};
