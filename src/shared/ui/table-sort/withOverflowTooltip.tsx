import { OverflowCell } from "./components/OverflowCell";
import { Column } from "@admiral-ds/react-ui";
import { ReactNode } from "react";

const isTextCell = (content: ReactNode): content is string | number =>
  typeof content === "string" || typeof content === "number";

export const withOverflowTooltip = (columns: Column[]): Column[] =>
  columns.map((column) => ({
    ...column,
    renderCell: (data, row, rowIdx) => {
      const content = column.renderCell
        ? column.renderCell(data, row, rowIdx)
        : data;

      if (isTextCell(content)) {
        return (
          <OverflowCell value={String(content)} cellAlign={column.cellAlign} />
        );
      }

      return content;
    },
  }));
