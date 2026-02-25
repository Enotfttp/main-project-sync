import { Column, Tag } from "@admiral-ds/react-ui";
import React from "react";

export const statusConfig = {
  DELIVERED: {
    kind: "warning" as const,
    text: "В процессе",
  },
  ERROR: {
    kind: "danger" as const,
    text: "Ошибка",
  },
};

export const columnList: Column[] = [
  {
    name: "id",
    title: "Uuid сообщения",
    width: "25%",
  },
  {
    name: "status",
    title: "Статус",
    width: "25%",
    renderCell: (status: string) => {
      const config = statusConfig[status as keyof typeof statusConfig];

      return <Tag kind={config.kind}>{config.text}</Tag>;
    },
  },
  {
    name: "statusCode",
    title: "Статус код",
    width: "25%",
  },
  {
    name: "statusDescription",
    title: "Описание статуса",
    width: "25%",
  },
];
