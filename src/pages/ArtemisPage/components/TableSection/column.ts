import { Column } from "@admiral-ds/react-ui";
import { EResponseTicketStatus } from "@entities/responseTicket/types";
import React from "react";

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
    renderCell(status): React.ReactNode {
      return EResponseTicketStatus[status];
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
