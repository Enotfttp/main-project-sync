import {
  IReportStatistics,
  IReportStatisticsToday,
} from "@entities/report/model";

export interface ISlice {
  label: string;
  value: number;
  color: string;
}

const color = {
  created: "var(--admiral-color-Neutral_Neutral40)",
  processing: "var(--admiral-color-Primary_Primary40)",
  done: "var(--admiral-color-Success_Success40)",
  cancel: "var(--admiral-color-Warning_Warning40)",
  error: "var(--admiral-color-Error_Error40)",
} as const;

export const toSlices = (
  stats?: IReportStatistics | IReportStatisticsToday,
): ISlice[] => [
  {
    label: "Создан",
    value: stats?.countCreatedStatus ?? 0,
    color: color.created,
  },
  {
    label: "В обработке",
    value: stats?.countProcessedStatus ?? 0,
    color: color.processing,
  },
  {
    label: "Обработан",
    value: stats?.countCompletedStatus ?? 0,
    color: color.done,
  },
  {
    label: "Отменен",
    value: stats?.countCancelStatus ?? 0,
    color: color.cancel,
  },
  {
    label: "В ошибке",
    value: stats?.countErrorStatus ?? 0,
    color: color.error,
  },
];
