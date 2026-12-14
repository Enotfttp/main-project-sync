import { validate } from "./validate";
import { IRenderField } from "../model/RenderFields.types";

const field = (patch: Partial<IRenderField> = {}): IRenderField => ({
  id: "name",
  name: "name",
  type: "text",
  label: "Имя",
  ...patch,
});

describe("validate", () => {
  it("пустой список полей не даёт ошибок", () => {
    expect(validate({}, [])).toEqual({});
  });

  it("необязательное пустое поле не даёт ошибки", () => {
    expect(validate({ name: "" }, [field()])).toEqual({});
  });

  it("обязательное пустое поле получает стандартный текст", () => {
    expect(validate({ name: "" }, [field({ required: true })])).toEqual({
      name: "Данное поле обязательное",
    });
  });

  it("обязательное пустое поле берёт errorText поля", () => {
    expect(
      validate({}, [field({ required: true, errorText: "Заполните имя" })]),
    ).toEqual({ name: "Заполните имя" });
  });

  it("ноль проходит проверку обязательности", () => {
    expect(
      validate({ name: 0 }, [field({ type: "number", required: true })]),
    ).toEqual({});
  });

  it("своя проверка не вызывается, если поле уже не заполнено", () => {
    let called = false;

    validate({ name: "" }, [
      field({
        required: true,
        validate: () => {
          called = true;
          return "своя";
        },
      }),
    ]);

    expect(called).toBe(false);
  });

  it("своя проверка пишет текст ошибки под именем поля и видит соседние значения", () => {
    expect(
      validate({ name: "a", other: "b" }, [
        field({
          validate: (value, values) =>
            value === "a" && values.other === "b" ? "плохо" : undefined,
        }),
      ]),
    ).toEqual({ name: "плохо" });
  });

  it("пустая строка своей проверки не считается ошибкой", () => {
    expect(validate({ name: "a" }, [field({ validate: () => "" })])).toEqual(
      {},
    );
  });
});
