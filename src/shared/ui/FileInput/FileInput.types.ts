import type { FileInputDimension } from "@admiral-ds/react-ui";
import type { InputHTMLAttributes } from "react";

export interface FileInputUIProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  /** Размер компонента: xl или m */
  dimension?: FileInputDimension;
  /** Ширина компонента */
  width?: string | number;
  /** Текст внутри области загрузки */
  title?: string;
  /** Разрешённые типы файлов */
  accept?: string;
  /** Разрешить выбор нескольких файлов */
  multiple?: boolean;
  isListView?: boolean;
  /** Максимальное количество файлов */
  maxFiles?: number;
  /** Текст при превышении maxFiles */
  maxFilesErrorText?: string;
  /** Callback при изменении списка файлов */
  onFilesChange?: (files: File[]) => void;
  /** Контролируемый режим */
  files?: File[];
  disabled?: boolean;
  renderCustomFileInput?: (options) => React.JSX.Element;
}
