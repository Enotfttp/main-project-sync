import { Option, SelectField, type SelectProps } from "@admiral-ds/react-ui";
import { Field, type FieldProps } from "react-final-form";
import { css } from "styled-components";

const compactStyles = css`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow-wrap: normal;
  word-wrap: normal;
`;

type TProps = Omit<FieldProps<string> & SelectProps, "children"> & {
  label: string;
  name: string;
  multiline?: boolean;
  width?: string;
  options?: {
    value: string;
    label: string;
  }[];
};

export const SelectFieldUI = ({ options = [], ...props }: TProps) => {
  return (
    <Field type={props.type} data-testid="form-select-field" {...props}>
      {({ input, meta }) => {
        return (
          <SelectField
            {...input}
            {...props}
            labelCssMixins={{
              label: compactStyles,
              additionalLabel: compactStyles,
              extraText: compactStyles,
            }}
            visibleLabelTooltips={{
              label: true,
              additionalLabel: true,
              extraText: true,
            }}
            data-container-id="selectFieldId"
            status={meta.touched && meta.error && "error"}
            extraText={meta.touched && (meta.error || "")}
          >
            {options.map(({ value, label }) => (
              <Option value={value} key={value}>
                {label}
              </Option>
            ))}
          </SelectField>
        );
      }}
    </Field>
  );
};
