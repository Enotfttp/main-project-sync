import styled from "styled-components";

export const JsonEditorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

export const JsonTextarea = styled.textarea<{ $hasError?: boolean }>`
  width: 100%;
  min-height: 300px;
  padding: 12px 16px;
  font-family: "Monaco", "Menlo", "Ubuntu Mono", monospace;
  font-size: 13px;
  line-height: 1.5;
  border: 1px solid
    ${({ $hasError, theme }) =>
      $hasError
        ? `var(--admiral-color-Error_Error60Main, ${theme?.color?.["Error/Error 60 Main"] ?? "#E63946"})`
        : `var(--admiral-color-Neutral_Neutral40, ${theme?.color?.["Neutral/Neutral 40"] ?? "#E2E5E8"})`};
  border-radius: 8px;
  resize: vertical;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: var(
      --admiral-color-Primary_Primary60Main,
      ${({ theme }) => theme?.color?.["Primary/Primary 60 Main"] ?? "#2B7DFF"}
    );
  }

  &:disabled {
    background-color: var(
      --admiral-color-Neutral_Neutral10,
      ${({ theme }) => theme?.color?.["Neutral/Neutral 10"] ?? "#F5F6F8"}
    );
    cursor: not-allowed;
  }
`;

export const ErrorBlock = styled.div`
  color: var(--admiral-color-Error_Error60Main, #e63946);
`;

export const ErrorList = styled.ul`
  margin: 0;
  padding-left: 20px;
  list-style: disc;
`;
