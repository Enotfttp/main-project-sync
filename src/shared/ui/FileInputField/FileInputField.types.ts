import type { InputHTMLAttributes } from "react";
import type { FileInputDimension } from "@admiral-ds/react-ui";

export interface FileInputFieldUIProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
  /** Размер компонента: xl (480px) или m (288px) */
  dimension?: FileInputDimension;
  /** Ширина компонента */
  width?: string | number;
  /** Текст внутри области загрузки */
  title?: string;
  /** Label над полем */
  label?: string;
  /** Дополнительный label */
  additionalLabel?: string;
  /** Разрешённые типы файлов (например: ".pdf,.jpg" или "image/*") */
  accept?: string;
  /** Разрешить выбор нескольких файлов */
  multiple?: boolean;
  /** Максимальное количество файлов (при превышении — статус error) */
  maxFiles?: number;
  /** Текст при превышении maxFiles */
  maxFilesErrorText?: string;
  /** Callback при изменении списка файлов */
  onFilesChange?: (files: File[]) => void;
  /** Контролируемый режим: список файлов */
  files?: File[];
  /** Отключено */
  disabled?: boolean;
  /** Имя поля — при указании интегрируется с react-final-form */
  name?: string;
}
