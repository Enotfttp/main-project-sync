import {
  FileInputField,
  FileItem,
  fullWidthPositionMixin,
  halfWidthPositionMixin,
} from "@admiral-ds/react-ui";
import type { FileInputFieldProps } from "@admiral-ds/react-ui";
import React, { useRef } from "react";
import { Field } from "react-final-form";
import type { FileInputFieldUIProps } from "./FileInputField.types";
import { compactStyles } from "./FileInputField.styled";
import { useFileList } from "./useFileList";

const LABEL_CSS = {
  label: compactStyles,
  additionalLabel: compactStyles,
  extraText: compactStyles,
};

const LABEL_TOOLTIPS = { label: true, additionalLabel: true, extraText: true };

type InternalProps = FileInputFieldUIProps & {
  value?: File[];
  onChange?: (files: File[]) => void;
  status?: "error";
  extraText?: string;
};

const FileInputFieldInternal = ({
  dimension = "xl",
  width = dimension === "xl" ? "480px" : "288px",
  title = dimension === "xl" ? "Загрузите файлы" : "Добавьте файлы",
  label,
  additionalLabel,
  accept,
  multiple = true,
  maxFiles,
  maxFilesErrorText = "Превышен лимит количества загружаемых файлов",
  onFilesChange,
  files: controlledFiles,
  disabled,
  name,
  value,
  onChange,
  status: statusProp,
  extraText: extraTextProp,
  ...restProps
}: InternalProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const {
    fileList,
    attributesMap,
    status,
    extraText,
    removeFile,
    handleChange,
  } = useFileList({
    controlledFiles,
    value,
    maxFiles,
    maxFilesErrorText,
    onFilesChange,
    onChange,
  });

  const filesLayoutCssMixin =
    dimension === "xl" ? halfWidthPositionMixin : fullWidthPositionMixin;

  return (
    <FileInputField
      dimension={dimension}
      disabled={disabled}
      width={width}
      title={title}
      label={label}
      additionalLabel={additionalLabel}
      accept={accept}
      multiple={multiple}
      ref={inputRef}
      onInput={handleChange}
      files={fileList}
      status={statusProp ?? status}
      extraText={extraTextProp ?? extraText}
      labelCssMixins={LABEL_CSS}
      visibleLabelTooltips={LABEL_TOOLTIPS}
      name={name}
      id={name}
      {...restProps}
    >
      {fileList.map((file) => {
        const attrs = attributesMap.get(file);
        if (!attrs) return null;
        return (
          <FileItem
            key={attrs.fileId}
            {...attrs}
            onCloseIconClick={() => removeFile(file)}
            dimension={dimension}
            filesLayoutCssMixin={filesLayoutCssMixin}
          />
        );
      })}
    </FileInputField>
  );
};

/** FileInputField — поле с label, для использования в формах. С name интегрируется с react-final-form. */
export const FileInputFieldUI = (props: FileInputFieldUIProps) => {
  if (props.name) {
    return (
      <Field<File[]> name={props.name} data-testid="form-file-input-field">
        {({ input, meta }) => (
          <FileInputFieldInternal
            {...props}
            value={input.value}
            onChange={input.onChange}
            status={meta.touched && meta.error ? "error" : undefined}
            extraText={meta.touched ? (meta.error as string) : undefined}
          />
        )}
      </Field>
    );
  }
  return <FileInputFieldInternal {...props} />;
};
