import {
  ErrorBlock,
  ErrorList,
  JsonEditorWrapper,
  JsonTextarea,
} from "./JsonEditor.styled";
import { T } from "@admiral-ds/react-ui";
import React from "react";

interface JsonEditorProps {
  value?: string;
  onChange: (value: string) => void;
  /** Ошибка синтаксиса JSON */
  error?: string;
  /** Ошибки валидации по IncomingMessageDto (плоский список) */
  validationErrors?: string[];
  disabled?: boolean;
}

export const JsonEditor = ({
  value = "",
  onChange,
  error,
  validationErrors = [],
  disabled = false,
}: JsonEditorProps) => {
  const hasError = !!error || validationErrors.length > 0;

  return (
    <JsonEditorWrapper>
      <T font="Body/Body 1 Long" as="div">
        Редактируйте JSON
      </T>
      <JsonTextarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder='{"metadata": {}, "comcMessages": []}'
        spellCheck={false}
        $hasError={hasError}
      />
      {error && (
        <ErrorBlock>
          <T font="Caption/Caption 1" as="span">
            {error}
          </T>
        </ErrorBlock>
      )}
      {validationErrors.length > 0 && (
        <ErrorBlock>
          <T font="Caption/Caption 1" as="div" style={{ marginBottom: 4 }}>
            Ошибки валидации (IncomingMessageDto):
          </T>
          <ErrorList>
            {validationErrors.map((msg, i) => (
              <li key={i}>
                <T font="Caption/Caption 1" as="span">
                  {msg}
                </T>
              </li>
            ))}
          </ErrorList>
        </ErrorBlock>
      )}
    </JsonEditorWrapper>
  );
};
