import { useFileList } from "@shared/ui/FileInputField/useFileList";
import { act, renderHook } from "@testing-library/react";
import type { ChangeEvent } from "react";
import { describe, expect, it, vi } from "vitest";

describe("useFileList", () => {
  it("при превышении maxFiles выставляет статус error и обрезает список", () => {
    const onFilesChange = vi.fn();
    const { result } = renderHook(() =>
      useFileList({
        maxFiles: 1,
        maxFilesErrorText: "Превышен лимит",
        onFilesChange,
      }),
    );
    const f1 = new File(["a"], "a.txt", { type: "text/plain" });
    const f2 = new File(["b"], "b.txt", { type: "text/plain" });
    const input = document.createElement("input");
    Object.defineProperty(input, "files", {
      value: [f1, f2],
      configurable: true,
    });
    act(() => {
      result.current.handleChange({
        target: input,
      } as ChangeEvent<HTMLInputElement>);
    });
    expect(result.current.status).toBe("error");
    expect(result.current.extraText).toBe("Превышен лимит");
    expect(result.current.fileList.length).toBe(1);
    expect(onFilesChange).toHaveBeenCalled();
  });

  it("removeFile очищает файл в неконтролируемом режиме", () => {
    const { result } = renderHook(() =>
      useFileList({
        maxFilesErrorText: "err",
      }),
    );
    const f = new File(["x"], "x.txt", { type: "text/plain" });
    const input = document.createElement("input");
    Object.defineProperty(input, "files", {
      value: [f],
      configurable: true,
    });
    act(() => {
      result.current.handleChange({
        target: input,
      } as ChangeEvent<HTMLInputElement>);
    });
    expect(result.current.fileList.length).toBe(1);
    act(() => {
      result.current.removeFile(f);
    });
    expect(result.current.fileList.length).toBe(0);
  });

  it("в контролируемом режиме следует за списком controlledFiles", () => {
    const f = new File(["z"], "z.txt", { type: "text/plain" });
    const { result, rerender } = renderHook(
      ({ files }: { files: File[] }) =>
        useFileList({
          controlledFiles: files,
          maxFilesErrorText: "err",
        }),
      { initialProps: { files: [] as File[] } },
    );
    expect(result.current.fileList).toEqual([]);
    rerender({ files: [f] });
    expect(result.current.fileList).toEqual([f]);
  });
});
