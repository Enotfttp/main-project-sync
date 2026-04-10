import { checkIncomingMessageTypes } from "@widgets/Modals/ModalFileUploader/utils/checkIncomingMessageTypes";
import { describe, expect, it } from "vitest";

describe("checkIncomingMessageTypes", () => {
  it("null на корне", () => {
    const e = checkIncomingMessageTypes(null);
    expect(e.some((x) => x.includes("ожидается объект"))).toBe(true);
  });

  it("массив вместо объекта", () => {
    expect(checkIncomingMessageTypes([]).length).toBeGreaterThan(0);
  });

  it("comcMessages не массив", () => {
    const e = checkIncomingMessageTypes({ comcMessages: "x" });
    expect(e.some((x) => x.includes("comcMessages"))).toBe(true);
  });

  it("валидная структура без ошибок типов", () => {
    const payload = {
      metadata: {
        uuid: "u1",
        timestamp: "2024-01-01T00:00:00Z",
        systemCode: "TSPB",
      },
      comcMessages: [
        {
          message: { uuid: "m1", timestamp: "2024-01-01T00:00:00Z" },
          documentSourceGuid: "d1",
          documentDateTime: "2024-01-01T00:00:00Z",
          processingBranchCode: "0000",
          eventType: "PACKAGE_ACTIVATION",
          packageSubscriptionId: 1,
          packageEventDate: "2024-01-01T00:00:00Z",
          accountNumber: "40702810000000000000",
          payer: {
            accountCode: "40702810000000000000",
            accountId: "a1",
            accountBranchCode: "0000",
            inn: "123456789012",
            name: "ООО Тест",
            contractId: "c1",
            mdmCode: "1234567890",
            recBank: {
              BIC: "044525225",
              corrAccount: "30101810400000000225",
              name: "Банк",
            },
          },
          utility: {
            currencyTariff: "RUB",
            amountFullCur: 100,
            priority: 1,
          },
          processDoc: {
            processCode: "TOCART",
            processStartDate: "2024-01-01T00:00:00Z",
            processEndDate: "2024-01-01T00:00:00Z",
          },
          packageData: {
            trfId: "t1",
            name: "Пакет",
            trfNumber: "1.1.1",
          },
        },
      ],
    };
    expect(checkIncomingMessageTypes(payload)).toEqual([]);
  });

  it("ошибка типов во вложенном comcMessages", () => {
    const e = checkIncomingMessageTypes({
      metadata: { uuid: "u", timestamp: "t", systemCode: "S" },
      comcMessages: [
        {
          message: { uuid: "m", timestamp: "t" },
          documentSourceGuid: "d",
          documentDateTime: "t",
          processingBranchCode: "0000",
          eventType: "PACKAGE_ACTIVATION",
          packageSubscriptionId: "bad" as unknown as number,
          packageEventDate: "t",
          accountNumber: "n",
          payer: {
            accountCode: "a",
            accountId: "i",
            accountBranchCode: "b",
            inn: "123456789012",
            name: "n",
            contractId: "c",
            mdmCode: "m",
            recBank: { BIC: "b", corrAccount: "c", name: "n" },
          },
          utility: { currencyTariff: "RUB", amountFullCur: 1, priority: 1 },
          processDoc: {
            processCode: "TOCART",
            processStartDate: "t",
            processEndDate: "t",
          },
          packageData: { trfId: "t", name: "n", trfNumber: "1" },
        },
      ],
    });
    expect(e.some((x) => x.includes("packageSubscriptionId"))).toBe(true);
  });
});
