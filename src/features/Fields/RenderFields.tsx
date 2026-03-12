import { RenderField } from "./RenderFields.types";
import {
  CheckboxFieldUI,
  DateFieldUI,
  InputFieldUI,
  RangeWithInput,
  SelectFieldUI,
} from "@shared/ui";
import React from "react";
import styled from "styled-components";

const FieldCell = styled.div<{ $fullWidth?: boolean }>`
  min-width: 0;
  ${({ $fullWidth }) => $fullWidth && "grid-column: 1 / -1;"}
`;

const isFullWidthField = (field: RenderField): boolean =>
  field.type === "date" ||
  field.type === "date-range" ||
  Boolean(field.withTime) ||
  Boolean(field.fullWidth);

export const renderField = (field: RenderField) => {
  const content = (() => {
    switch (field?.type) {
      case "number":
      case "text":
        return <InputFieldUI {...field} dimension="m" />;

      case "date":
      case "date-range":
        return <DateFieldUI {...field} dimension="m" />;

      case "select":
      case "multiselect":
        return (
          <SelectFieldUI
            {...field}
            multiple={field.type === "multiselect"}
            dimension="m"
          />
        );

      case "boolean":
        return <CheckboxFieldUI {...field} dimension="m" />;

      case "range":
        return <RangeWithInput {...field} dimension="m" />;

      default:
        return null;
    }
  })();

  if (!content) return null;

  return (
    <FieldCell key={field.id} $fullWidth={isFullWidthField(field)}>
      {content}
    </FieldCell>
  );
};
