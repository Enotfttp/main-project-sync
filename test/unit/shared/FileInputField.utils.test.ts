import {
  createFileAttributes,
  filesAreEqual,
  generateFileId,
} from "@shared/ui/FileInputField/FileInputField.utils";
import { describe, expect, it } from "vitest";

describe("FileInputField.utils", () => {
  describe("filesAreEqual", () => {
    it("один и тот же File", () => {
      const f = new File(["a"], "a.txt", { type: "text/plain" });
      expect(filesAreEqual(f, f)).toBe(true);
    });

    it("разные имена", () => {
      const a = new File(["a"], "a.txt", { type: "text/plain" });
      const b = new File(["a"], "b.txt", { type: "text/plain" });
      expect(filesAreEqual(a, b)).toBe(false);
    });
  });

  describe("generateFileId", () => {
    it("префикс file-", () => {
      expect(generateFileId()).toMatch(/^file-/);
    });
  });

  describe("createFileAttributes", () => {
    it("текстовый файл", () => {
      const f = new File(["x"], "note.txt", { type: "text/plain" });
      const attrs = createFileAttributes(f);
      expect(attrs.fileName).toBe("note");
      expect(attrs.status).toBe("Uploaded");
      expect(attrs.previewImageURL).toBeUndefined();
    });

    it("изображение — preview", () => {
      const f = new File(["x"], "pic.png", { type: "image/png" });
      const attrs = createFileAttributes(f);
      expect(attrs.previewImageURL).toBeDefined();
    });
  });
});
