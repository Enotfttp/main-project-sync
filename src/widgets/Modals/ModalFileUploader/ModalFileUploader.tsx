import { JsonEditor } from "./components/JsonEditor";
import {
  ButtonGroupWrapper,
  StyledModalFileUploader,
} from "./ModalFileUploader.styled";
import {
  flattenValidationErrors,
  validateJsonIncomingMessage,
} from "./utils/validateJsonIncomingMessage";
import { Button } from "@admiral-ds/react-ui";
import { getGetReceiveMessagesRequestQueryKey } from "@entities/artemis-ticket-response-messages";
import { usePostTippRequest } from "@entities/artemis-tipp-incoming-messages";
import { useModalManager } from "@features/ModalRouting/useModalManager";
import { FileInput, HorizontalTabsTemplate } from "@shared/ui";
import { useQueryClient } from "@tanstack/react-query";
import * as React from "react";
import { useEffect, useMemo, useState } from "react";

const tabs = [
  {
    text: "Загрузить json",
    tabId: "1",
  },
  {
    text: "Json форматтер",
    tabId: "2",
  },
];
const INITIAL_JSON = JSON.stringify(
  {
    metadata: { uuid: "", timestamp: "", systemCode: "" },
    comcMessages: [],
  },
  null,
  2,
);

const readFileAsText = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("Ошибка чтения файла"));
    reader.readAsText(file);
  });

export const ModalFileUploader = () => {
  const queryClient = useQueryClient();
  const { closeModal } = useModalManager();

  const [tab, setTab] = useState(tabs[0].tabId);
  const [jsonText, setJsonText] = useState(INITIAL_JSON);
  const [showEditor, setShowEditor] = useState(false);
  const [parseError, setParseError] = useState<string | undefined>();

  const { mutateAsync } = usePostTippRequest({
    mutation: {
      onSuccess: () =>
        queryClient.invalidateQueries({
          queryKey: getGetReceiveMessagesRequestQueryKey(),
        }),
    },
  });

  const { editorParseError, editorValidationErrors } = useMemo(() => {
    const result = validateJsonIncomingMessage(jsonText);
    if (result.success) {
      return { editorParseError: undefined, editorValidationErrors: [] };
    }
    if ("parseError" in result) {
      return {
        editorParseError: result.parseError,
        editorValidationErrors: [] as string[],
      };
    }
    const validationList = flattenValidationErrors(result.validationErrors);
    const typeList = result.typeErrors ?? [];
    return {
      editorParseError: undefined,
      editorValidationErrors: [...validationList, ...typeList],
    };
  }, [jsonText]);

  const handleFilesChange = async (files: File[]) => {
    if (files.length === 0) return;
    setParseError(undefined);
    try {
      const text = await readFileAsText(files[0]);
      JSON.parse(text); // проверка валидности
      setJsonText(JSON.stringify(JSON.parse(text), null, 2));
      setShowEditor(true);
    } catch (e) {
      setParseError(
        e instanceof SyntaxError ? "Невалидный JSON" : "Ошибка чтения файла",
      );
    }
  };

  const handleSubmit = () => {
    mutateAsync({ data: JSON.parse(jsonText) }).finally(() => {
      closeModal();
    });
  };

  useEffect(() => {
    if (!jsonText) setShowEditor(false);
  }, [jsonText]);

  const memoJsomEditor = useMemo(
    () => (
      <>
        <JsonEditor
          value={jsonText}
          onChange={setJsonText}
          error={editorParseError}
          validationErrors={editorValidationErrors}
        />

        <ButtonGroupWrapper dimension="m">
          <Button
            dimension="m"
            onClick={handleSubmit}
            disabled={editorValidationErrors.length > 0}
          >
            Отправить запрос
          </Button>
          <FileInput
            isListView={false}
            dimension="m"
            accept=".json,.txt,application/json,text/plain"
            maxFiles={1}
            onFilesChange={handleFilesChange}
            renderCustomFileInput={(options) => (
              <Button
                appearance="secondary"
                dimension="m"
                onClick={() => options.onQueryUpload()}
              >
                Загрузите другой файл (.json, .txt)
              </Button>
            )}
          />
        </ButtonGroupWrapper>
      </>
    ),
    [jsonText, editorParseError, editorValidationErrors],
  );

  return (
    <StyledModalFileUploader>
      <HorizontalTabsTemplate
        tabs={tabs}
        onSelectTab={setTab}
        defaultSelectedTabId={tab}
      />
      {tab === "1" &&
        (!showEditor ? (
          <>
            <FileInput
              dimension="xl"
              width="100%"
              title="Загрузите файл (.json, .txt)"
              accept=".json,.txt,application/json,text/plain"
              maxFiles={1}
              onFilesChange={handleFilesChange}
            />
            {parseError && (
              <span style={{ color: "var(--admiral-color-Error_Error60Main)" }}>
                {parseError}
              </span>
            )}
          </>
        ) : (
          memoJsomEditor
        ))}
      {tab === "2" && memoJsomEditor}
    </StyledModalFileUploader>
  );
};
