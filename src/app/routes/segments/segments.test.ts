import { documentInfoPath, documentPath } from "./document";
import { HISTORY_PATH, historyPath } from "./history";
import { OPTION_PATH, optionPath } from "./option";
import { OPTION_INFO_PATH, optionInfoPath } from "./option-info";
import { PACKAGE_PATH, packagePath } from "./package";
import { PACKAGE_INFO_PATH, packageInfoPath } from "./package-info";
import { PERIOD_PATH, periodPath } from "./period";
import { REPORT_PATH } from "./report";
import { REQUEST_PATH } from "./request";
import { REQUEST_INFO_PATH, requestInfoPath } from "./request-info";
import { SCHEDULE_PATH } from "./schedule";
import { SCHEDULE_INFO_PATH, scheduleInfoPath } from "./schedule-info";

describe("сборщики маршрутов", () => {
  it("documentPath собирает карточку документа и вложенное объединение", () => {
    const path = documentPath("documents", "Документы");

    expect(path.root).toBe("documents");
    expect(path.label).toBe("Документы");
    expect(path.detail.label).toBe("Подробная информация по документу");
    expect(path.detail.documentUnion.root).toBe(
      ":idDocumentUnion/documentUnions",
    );

    expect(
      documentPath("documents", "Документы", "Свой заголовок").detail.label,
    ).toBe("Свой заголовок");
  });

  it("documentInfoPath и historyPath подставляют переданный root", () => {
    expect(documentInfoPath(":idDocument")).toEqual({
      root: ":idDocument",
      label: "Информация по документу",
      documentUnion: documentPath("x", "y").detail.documentUnion,
    });
    expect(historyPath(":idHistory/history")).toEqual(HISTORY_PATH);
    expect(HISTORY_PATH.label).toBe("История по запросу №:idHistory");
  });

  it("periodPath вкладывает список документов и свой заголовок карточки", () => {
    const path = periodPath("periods", "Периоды", "Свой документ");

    expect(path.document.root).toBe(":idPeriod/documents");
    expect(path.document.detail.label).toBe("Свой документ");
    expect(PERIOD_PATH.root).toBe(":id/periods");
    expect(PERIOD_PATH.document.detail.label).toBe(
      "Подробная информация по документу",
    );
  });

  it("option, package и info-пути собирают вложенные списки", () => {
    expect(optionPath(":idPackage/options").detail.document.root).toBe(
      ":idOption/documents",
    );
    expect(OPTION_PATH.root).toBe(":idPackage/options");
    expect(packagePath("packages").detail.option).toBe(OPTION_PATH);
    expect(PACKAGE_PATH.root).toBe("packages");
    expect(packageInfoPath(":id/package/:idPackage").option.root).toBe(
      "options",
    );
    expect(PACKAGE_INFO_PATH.root).toBe(":id/package/:idPackage");
    expect(optionInfoPath(":id/option/:idOption").document.root).toBe(
      "documents",
    );
    expect(OPTION_INFO_PATH.root).toBe(":id/option/:idOption");
  });

  it("schedule, request и report ссылаются на те же вложенные узлы", () => {
    expect(
      scheduleInfoPath(":id/schedules/:idSchedule").period.document.detail
        .label,
    ).toBe("Подробная информация о документе");
    expect(SCHEDULE_INFO_PATH.root).toBe(":id/schedules/:idSchedule");
    expect(requestInfoPath("requests/:idRequest").history).toBe(HISTORY_PATH);
    expect(REQUEST_INFO_PATH.scheduleInfo).toBe(SCHEDULE_INFO_PATH);
    expect(SCHEDULE_PATH.detail.period).toBe(PERIOD_PATH);
    expect(REQUEST_PATH.detail.history).toBe(HISTORY_PATH);
    expect(REPORT_PATH.cardIndexControl.detail.root).toBe("?id=:id");
    expect(REPORT_PATH.notIncomedMonthsComissions.documentInfo.root).toBe(
      ":idDocument",
    );
    expect(REPORT_PATH.errorComcRequests.root).toBe("errorComcRequests");
  });
});
