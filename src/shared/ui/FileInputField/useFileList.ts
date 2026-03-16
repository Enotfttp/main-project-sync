import { createFileAttributes, filesAreEqual } from "./FileInputField.utils";
import type { FileAttributeProps } from "@admiral-ds/react-ui";
import { useCallback, useEffect, useState } from "react";

type UseFileListParams = {
  controlledFiles?: File[];
  value?: File[];
  maxFiles?: number;
  maxFilesErrorText: string;
  onFilesChange?: (files: File[]) => void;
  onChange?: (files: File[]) => void;
};

export const useFileList = ({
  controlledFiles,
  value,
  maxFiles,
  maxFilesErrorText,
  onFilesChange,
  onChange,
}: UseFileListParams) => {
  const [internalFiles, setInternalFiles] = useState<File[]>([]);
  const [attributesMap, setAttributesMap] = useState(
    new Map<File, FileAttributeProps>(),
  );
  const [status, setStatus] = useState<"error" | undefined>(undefined);
  const [extraText, setExtraText] = useState<React.ReactNode>(undefined);

  const isControlled = controlledFiles !== undefined || value !== undefined;
  const fileList = controlledFiles ?? value ?? internalFiles;
  const controlledList = controlledFiles ?? value;

  const notify = useCallback(
    (files: File[]) => {
      onFilesChange?.(files);
      onChange?.(files);
    },
    [onFilesChange, onChange],
  );

  const revokeAndRemove = useCallback(
    (file: File, map: Map<File, FileAttributeProps>) => {
      const attrs = map.get(file);
      if (attrs?.previewImageURL) URL.revokeObjectURL(attrs.previewImageURL);
      map.delete(file);
    },
    [],
  );

  useEffect(() => {
    if (!isControlled || !controlledList) return;
    setAttributesMap((prev) => {
      const next = new Map<File, FileAttributeProps>();
      controlledList.forEach((file) => {
        const existing = [...prev.entries()].find(([f]) =>
          filesAreEqual(f, file),
        );
        next.set(file, existing ? existing[1] : createFileAttributes(file));
      });
      prev.forEach((attrs, file) => {
        if (!controlledList.some((f) => filesAreEqual(f, file))) {
          if (attrs.previewImageURL) URL.revokeObjectURL(attrs.previewImageURL);
        }
      });
      return next;
    });
  }, [isControlled, controlledList]);

  const removeFile = useCallback(
    (fileToRemove: File) => {
      const updated = fileList.filter((f) => !filesAreEqual(f, fileToRemove));
      const nextMap = new Map(attributesMap);
      revokeAndRemove(fileToRemove, nextMap);

      if (!isControlled) {
        setInternalFiles(updated);
        setAttributesMap(nextMap);
      }
      setStatus(undefined);
      setExtraText(undefined);
      notify(updated);
    },
    [fileList, attributesMap, isControlled, revokeAndRemove, notify],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selected = Array.from(e.target.files ?? []);
      const nextMap = new Map(attributesMap);
      const kept = fileList.filter(
        (f) => selected.findIndex((s) => filesAreEqual(s, f)) === -1,
      );
      fileList.forEach((f) => {
        if (selected.some((s) => filesAreEqual(s, f)))
          revokeAndRemove(f, nextMap);
      });

      let newList = [...kept, ...selected];
      if (maxFiles !== undefined && newList.length > maxFiles) {
        selected.splice(maxFiles - kept.length);
        newList = [...kept, ...selected];
        setStatus("error");
        setExtraText(maxFilesErrorText);
      } else {
        setStatus(undefined);
        setExtraText(undefined);
      }

      selected.forEach((file) =>
        nextMap.set(file, createFileAttributes(file) as FileAttributeProps),
      );

      if (!isControlled) {
        setInternalFiles(newList);
        setAttributesMap(nextMap);
      }
      notify(newList);
    },
    [
      fileList,
      attributesMap,
      maxFiles,
      maxFilesErrorText,
      isControlled,
      revokeAndRemove,
      notify,
    ],
  );

  return {
    fileList,
    attributesMap,
    status,
    extraText,
    setStatus,
    setExtraText,
    removeFile,
    handleChange,
  };
};
