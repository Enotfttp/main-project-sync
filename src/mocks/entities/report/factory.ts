import { documentDb } from "../document/factory";
import { requestDb } from "../request/factory";
import { scheduleDb } from "../schedule/factory";
import {
  EventType,
  IReportCardIndexControlInfo,
  IReportInfo,
  IReportStatistics,
  IReportStatisticsToday,
  PeriodStatus,
} from "@entities/report/model";
import {
  createCollection,
  fakeAmount,
  fakeFutureIsoDate,
  fakeIsoDate,
  faker,
} from "@mocks/lib";
import { keysOf } from "@shared/lib";

const periodStatus = keysOf(PeriodStatus);
const eventTypes = keysOf(EventType);

export const createReportItem = (): IReportInfo => {
  const sch = faker.helpers.arrayElement(scheduleDb.all());
  const req = faker.helpers.arrayElement(requestDb.all());
  const doc = faker.helpers.arrayElement(documentDb.all());

  const notRequiredFields = faker.datatype.boolean()
    ? {
        documentId: doc.documentId,
        documentDate: doc.documentDate,
        documentType: doc.documentType,
        documentProcessCode: doc.documentProcessCode,
        documentStatus: doc.documentStatus,
        orderStatus: doc.orderStatus,
        amountFullCur: fakeAmount(),
        documentMerged: doc.documentMerged,
        purpose: doc.purpose,
      }
    : {};

  return {
    requestId: req.requestId,
    scheduleSourceGuid: sch.scheduleSourceGuid,
    ...notRequiredFields,
  };
};

export const reportDb = createCollection("documentId", createReportItem, 50);

export const createReportIndexControlItem = (): IReportCardIndexControlInfo => {
  const sch = faker.helpers.arrayElement(scheduleDb.all());

  return {
    scheduleSourceGuid: sch.scheduleSourceGuid,
    date: sch.date,
    processEndDate: fakeIsoDate(),
    eventType: faker.helpers.arrayElement(eventTypes),
    scheduleStatus: sch.scheduleStatus,
    periodStatus: faker.helpers.arrayElement(periodStatus),
  };
};

export const reportIndexControlDb = createCollection(
  "scheduleSourceGuid",
  createReportIndexControlItem,
  50,
);

export const createReportStatistics = (): IReportStatistics => {
  const startDate = fakeIsoDate();
  const endDate = fakeFutureIsoDate(startDate);

  return {
    countCreatedStatus: faker.number.int({ min: 1, max: 100 }),
    countProcessedStatus: faker.number.int({ min: 1, max: 100 }),
    countCompletedStatus: faker.number.int({ min: 1, max: 100 }),
    countCancelStatus: faker.number.int({ min: 1, max: 100 }),
    countErrorStatus: faker.number.int({ min: 1, max: 100 }),
    startDate,
    endDate,
  };
};

export const toReportStatisticsToday = ({
  startDate: _startDate,
  endDate: _endDate,
  ...info
}: IReportStatistics): IReportStatisticsToday => info;
