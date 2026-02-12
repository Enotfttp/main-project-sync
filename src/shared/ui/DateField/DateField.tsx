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
          let date;
          let time;

          if (input.value) {
            const normDate = normalizedDate(input.value, true);
            [date, time] = normDate.split(" ");
          }

          const handleChangeTime = ({ currentTarget: { value } }) => {
            const [hours, minutes] = value.split(":");
            const newDate = new Date(currentDate);

            newDate.setHours(hours);
            newDate.setMinutes(minutes);

            input.onChange(newDate);
          };

          const handleChangeDate = ({ currentTarget: { value } }) => {
            const newDate = new Date(currentDate);
            const [day, month, year] = value.split(".");

            newDate.setDate(day);
            newDate.setMonth(month);
            newDate.setFullYear(year);

            input.onChange(newDate);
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
