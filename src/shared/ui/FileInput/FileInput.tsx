import type { FileInputUIProps } from "./FileInput.types";
import { useFileList } from "../FileInputField/useFileList";
import {
  FileInput as AdmiralFileInput,
  FileItem,
  fullWidthPositionMixin,
  halfWidthPositionMixin,
} from "@admiral-ds/react-ui";
import React, { useRef } from "react";

export const FileInput = ({
  dimension = "xl",
  width = dimension === "xl" ? "480px" : "288px",
  title = dimension === "xl" ? "Загрузите файлы" : "Добавьте файлы",
  accept,
  multiple = true,
  maxFiles,
  maxFilesErrorText = "Превышен лимит количества загружаемых файлов",
  onFilesChange,
  files: controlledFiles,
  disabled,
  isListView = true,
  ...restProps
}: FileInputUIProps) => {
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
    maxFiles,
    maxFilesErrorText,
    onFilesChange,
  });

  const filesLayoutCssMixin =
    dimension === "xl" ? halfWidthPositionMixin : fullWidthPositionMixin;

  return (
    <AdmiralFileInput
      ref={inputRef}
      dimension={dimension}
      disabled={disabled}
      width={width}
      title={title}
      accept={accept}
      multiple={multiple}
      onInput={handleChange}
      files={fileList}
      status={status}
      extraText={extraText}
      {...restProps}
    >
      {isListView &&
        fileList.map((file) => {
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
    </AdmiralFileInput>
  );
};
