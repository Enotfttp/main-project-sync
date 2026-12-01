import { IReportStatistics } from "@entities/report/model";

export interface ISlice {
  label: string;
  value: number;
  color: string;
}

const color = {
  created: "var(--admiral-color-Neutral_Neutral50, #8d9399)",
  processing: "var(--admiral-color-Primary_Primary60Main, #3d7eea)",
  done: "var(--admiral-color-Success_Success50Main, #2f9e4f)",
  cancel: "var(--admiral-color-Warning_Warning50Main, #f0a030)",
  error: "var(--admiral-color-Error_Error60Main, #e34848)",
} as const;

export const toSlices = (stats?: IReportStatistics): ISlice[] => [
  {
    label: "Создан",
    value: stats?.countCreatedStutus ?? 0,
    color: color.created,
  },
  {
    label: "В обработке",
    value: stats?.countProcessedStutus ?? 0,
    color: color.processing,
  },
  {
    label: "Обработан",
    value: stats?.countCompletedStutus ?? 0,
    color: color.done,
  },
  {
    label: "Отменен",
    value: stats?.countCancelStutus ?? 0,
    color: color.cancel,
  },
  {
    label: "В ошибке",
    value: stats?.countErrorStutus ?? 0,
    color: color.error,
  },
];
