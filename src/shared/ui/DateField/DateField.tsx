import {
  DateField,
  DateFieldProps,
  DateTimeContainer,
  DateTimeDateInput,
  DateTimeSeparator,
  DateTimeTimeInput,
  Field as FieldAdmiral,
} from "@admiral-ds/react-ui";
import { RenderField } from "@features/Fields/RenderFields.types";
import { calculateMaxDate, parseDateString } from "@features/Filter/utils";
import { normalizedDate } from "@shared/utils/utils";
import React from "react";
import { Field, FieldProps } from "react-final-form";

type TProps = Omit<
  FieldProps<string> & DateFieldProps & Partial<RenderField>,
  "children"
> & {
  label: string;
  name: string;
  multiline?: boolean;
  width?: string;
  withTime?: boolean;
};

export const DateFieldUI = ({ ...props }: TProps) => {
  const { type, ...otherProps } = props;
  const validateDateRange = (value: string) => {
    if (props.type === "date-range" && props?.dateDifference && value) {
      const [dateFrom, dateTo] = value.split("-").map((s) => s?.trim());

      if (!dateFrom || !dateTo || dateTo.includes("__")) return undefined;

      const maxDate = calculateMaxDate(dateFrom, props.dateDifference);
      const parsedDateTo = parseDateString(dateTo);

      if (maxDate && parsedDateTo) {
        if (parsedDateTo > maxDate) {
          return props?.errorText || "";
        }
      }
    }
    return undefined;
  };

  return (
    <Field
      data-testid="form-date-field"
      validate={validateDateRange}
      {...otherProps}
    >
      {({ input, meta }) => {
        const handleChange = ({ currentTarget: { value } }) => {
          input.onChange(value);
        };

        if (props?.withTime) {
          const currentDate = input.value;
          let date = "";
          let time = "";

          if (input.value) {
            const parsed = new Date(input.value);
            if (!Number.isNaN(parsed.getTime())) {
              const normDate = normalizedDate(input.value, true);
              [date, time] = normDate.split(" ");
            }
          }

          const handleChangeTime = ({
            currentTarget: { value },
          }: React.ChangeEvent<HTMLInputElement>) => {
            if (!value) {
              input.onChange("");
              return;
            }
            if (!currentDate) {
              input.onChange("");
              return;
            }
            const [hours, minutes] = value.split(":");
            const newDate = new Date(currentDate);
            if (Number.isNaN(newDate.getTime())) {
              input.onChange("");
              return;
            }
            newDate.setHours(Number(hours) || 0, Number(minutes) || 0);
            input.onChange(newDate.toISOString());
          };

          const handleChangeDate = ({
            currentTarget: { value },
          }: React.ChangeEvent<HTMLInputElement>) => {
            if (!value) {
              input.onChange("");
              return;
            }
            const [day, month, year] = value.split(".").map(Number);
            if (!day || !month || !year) {
              input.onChange("");
              return;
            }
            const newDate = currentDate
              ? new Date(currentDate)
              : new Date(year, month - 1, day);
            if (Number.isNaN(newDate.getTime())) {
              input.onChange("");
              return;
            }
            newDate.setFullYear(year, month - 1, day);
            input.onChange(newDate.toISOString());
          };
          return (
            <FieldAdmiral {...otherProps}>
              <DateTimeContainer {...otherProps}>
                <DateTimeDateInput
                  {...input}
                  {...otherProps}
                  value={date}
                  onChange={handleChangeDate}
                  required={props?.required}
                  status={meta.touched && meta.error && "error"}
                  extraText={meta.touched && (meta.error || "")}
                  data-testid={`form-date-${input.name}`}
                />
                <DateTimeSeparator />
                <DateTimeTimeInput
                  {...input}
                  {...otherProps}
                  value={time}
                  onChange={handleChangeTime}
                  required={props?.required}
                  status={meta.touched && meta.error && "error"}
                  extraText={meta.touched && (meta.error || "")}
                  data-testid={`form-date-${input.name}`}
                />
              </DateTimeContainer>
            </FieldAdmiral>
          );
        }

        return (
          <DateField
            {...input}
            {...props}
            type={props.type}
            onChange={handleChange}
            required={props?.required}
            status={meta.touched && meta.error && "error"}
            extraText={meta.touched && (meta.error || "")}
            data-testid={`form-date-${input.name}`}
          />
        );
      }}
    </Field>
  );
};
