import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

URL.createObjectURL = vi.fn(() => "blob:mock");
URL.revokeObjectURL = vi.fn();

globalThis.ResizeObserver = class ResizeObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
};

globalThis.IntersectionObserver = class IntersectionObserver {
  readonly root = null;
  readonly rootMargin = "";
  readonly thresholds = [0];
  constructor() {}
  disconnect(): void {}
  observe(): void {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
  unobserve(): void {}
} as typeof IntersectionObserver;

globalThis.DataTransfer = class DataTransfer {
  items: DataTransferItemList;
  constructor() {
    const storage: File[] = [];
    this.items = {
      get length() {
        return storage.length;
      },
      add(file: File) {
        storage.push(file);
        return null;
      },
      remove: () => {},
      clear: () => {
        storage.length = 0;
      },
    } as unknown as DataTransferItemList;
  }
} as typeof DataTransfer;
