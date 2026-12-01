import {
  createReportStatistics,
  reportDb,
  toReportStatisticsToday,
} from "./factory";
import {
  IReportInfo,
  IReportStatistics,
  IReportStatisticsToday,
  TReportsPaginationResponse,
} from "@entities/report/model";
import {
  apiPath,
  filterItems,
  paginate,
  readListRequest,
  sortItems,
} from "@mocks/lib";
import { delay, http, HttpResponse } from "msw";

type TReportPeriod = {
  dateFrom?: IsoDate;
  dateTo?: IsoDate;
};

const byDocumentPeriod = (items: IReportInfo[], filters?: TReportPeriod) =>
  items.filter((item) => {
    if (!item.documentDate) return true;
    if (filters?.dateFrom && item.documentDate < filters.dateFrom) return false;
    if (filters?.dateTo && item.documentDate < filters.dateTo) return false;
    return true;
  });

export const handlers = [
  /** response */
  http.get(
    apiPath("/reports/not-incomed-months-comissions"),
    async ({ request }) => {
      await delay();
      const { filters, page, sort } = await readListRequest<
        object,
        IReportInfo
      >(request);
      const items = filterItems(reportDb.all(), filters);

      return HttpResponse.json<TReportsPaginationResponse>(
        paginate(sortItems(items, sort), page),
      );
    },
  ),

  /** response */
  http.get(
    apiPath("/reports/not-incomed-advanced-comissions"),
    async ({ request }) => {
      await delay();
      const { filters, page, sort } = await readListRequest<
        object,
        IReportInfo
      >(request);
      const items = filterItems(reportDb.all(), filters);

      return HttpResponse.json<TReportsPaginationResponse>(
        paginate(sortItems(items, sort), page),
      );
    },
  ),

  /** response */
  http.get(
    apiPath("/reports/not-incomed-package-change-comissions"),
    async ({ request }) => {
      await delay();
      const { filters, page, sort } = await readListRequest<
        object,
        IReportInfo
      >(request);
      const items = filterItems(reportDb.all(), filters);

      return HttpResponse.json<TReportsPaginationResponse>(
        paginate(sortItems(items, sort), page),
      );
    },
  ),

  /** response */
  http.post(apiPath("/reports/error-comc-requests"), async ({ request }) => {
    await delay();
    const { filters, page, sort } = await readListRequest<
      TReportPeriod,
      IReportInfo
    >(request);

    const items = byDocumentPeriod(reportDb.all(), filters);

    return HttpResponse.json<TReportsPaginationResponse>(
      paginate(sortItems(items, sort), page),
    );
  }),

  /** response */
  http.post(apiPath("/reports/card-index-control"), async ({ request }) => {
    await delay();
    const { filters, page, sort } = await readListRequest<
      TReportPeriod,
      IReportInfo
    >(request);

    const items = byDocumentPeriod(reportDb.all(), filters);

    return HttpResponse.json<TReportsPaginationResponse>(
      paginate(sortItems(items, sort), page),
    );
  }),

  /** response */
  http.post(
    apiPath("/reports/validation-error-documents"),
    async ({ request }) => {
      await delay();
      const { filters, page, sort } = await readListRequest<
        TReportPeriod,
        IReportInfo
      >(request);

      const items = byDocumentPeriod(reportDb.all(), filters);

      return HttpResponse.json<TReportsPaginationResponse>(
        paginate(sortItems(items, sort), page),
      );
    },
  ),

  /** response */
  http.post(
    apiPath("/reports/created-or-accepted-documents"),
    async ({ request }) => {
      await delay();
      const { filters, page, sort } = await readListRequest<
        TReportPeriod,
        IReportInfo
      >(request);

      const items = byDocumentPeriod(reportDb.all(), filters);

      return HttpResponse.json<TReportsPaginationResponse>(
        paginate(sortItems(items, sort), page),
      );
    },
  ),

  /** response */
  http.get(apiPath("/reports/payment-schedule-statuses"), async () => {
    await delay();
    const statistics = createReportStatistics();

    return HttpResponse.json<IReportStatistics>(statistics);
  }),

  /** response */
  http.get(apiPath("/reports/payment-schedule-today"), async () => {
    await delay();
    const statistics = toReportStatisticsToday(createReportStatistics());

    return HttpResponse.json<IReportStatisticsToday>(statistics);
  }),
];
