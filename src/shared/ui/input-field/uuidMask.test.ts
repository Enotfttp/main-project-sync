import { isUuid, maskUuid, UUID_LENGTH } from "./uuidMask";

const uuid = "12345678-90ab-cdef-1234-567890abcdef";

describe("isUuid", () => {
  it("принимает uuid из 36 символов в нижнем регистре", () => {
    expect(UUID_LENGTH).toBe(36);
    expect(isUuid(uuid)).toBe(true);
  });

  it("отклоняет короткий, верхний регистр и строку без дефисов", () => {
    expect(isUuid("12345678-90ab-cdef")).toBe(false);
    expect(isUuid(uuid.toUpperCase())).toBe(false);
    expect(isUuid("1234567890abcdef1234567890abcdef")).toBe(false);
  });
});

describe("maskUuid", () => {
  it("пустой ввод возвращает пустой объект", () => {
    expect(maskUuid(null)).toEqual({});
    expect(maskUuid(undefined)).toEqual({});
  });

  it("оставляет только hex, приводит к нижнему регистру и ставит дефисы", () => {
    expect(
      maskUuid({
        value: "12345678-90AB-CDEF-zzzz-1234567890AB",
        selectionStart: 14,
        selectionEnd: 14,
      }),
    ).toEqual({
      value: "12345678-90ab-cdef-1234-567890ab",
      selectionStart: 13,
      selectionEnd: 13,
    });
  });

  it("курсор остаётся на том же количестве hex-символов, дефис в сыром вводе не считается", () => {
    expect(
      maskUuid({
        value: "12345678-90",
        selectionStart: 9,
        selectionEnd: 9,
      }),
    ).toEqual({
      value: "12345678-90",
      selectionStart: 8,
      selectionEnd: 8,
    });
  });

  it("без selectionStart курсор ставится в конец отформатированного значения", () => {
    expect(maskUuid({ value: "abcd" })).toEqual({
      value: "abcd",
      selectionStart: 4,
      selectionEnd: 4,
    });
  });

  it("пустое value даёт пустую строку и курсор в начале", () => {
    expect(
      maskUuid({ value: undefined, selectionStart: 0, selectionEnd: 0 }),
    ).toEqual({
      value: "",
      selectionStart: 0,
      selectionEnd: 0,
    });
  });
});
