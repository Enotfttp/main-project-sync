import { Column } from "@admiral-ds/react-ui";
import { mapEventType } from "@entities/report/model";
import {
  ReportPeriodStatusTag,
  ReportScheduleStatusTag,
} from "@entities/report/ui";
import { normalizedDate } from "@shared/lib";
import React from "react";

export const columnList: Column[] = [
  {
    name: "scheduleSourceGuid",
    title: "Идентификатор графика",
    width: "20%",
    sortable: true,
  },
  {
    name: "date",
    title: "Дата поступления графика",
    width: "16%",
    sortable: true,
    renderCell: (date) => {
      return normalizedDate(date);
    },
  },
  {
    name: "processEndDate",
    title: "Дата окончания списания комиссии",
    width: "16%",
    sortable: true,
    renderCell: (date) => {
      return normalizedDate(date);
    },
  },
  {
    name: "eventType",
    title: "Тип события",
    width: "16%",
    sortable: true,
    renderCell: (status) => {
      return mapEventType(status);
    },
  },
  {
    name: "scheduleStatus",
    title: "Статус графика",
    width: "16%",
    sortable: true,
    renderCell(status) {
      return <ReportScheduleStatusTag status={status} />;
    },
  },
  {
    name: "periodStatus",
    title: "Статус периода",
    width: "16%",
    sortable: true,
    renderCell(status) {
      return <ReportPeriodStatusTag status={status} />;
    },
  },
];
