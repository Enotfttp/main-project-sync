import {
  IReportStatistics,
  IReportStatisticsToday,
  TReportsCardIndexControlPaginationResponse,
  TReportsCardIndexControlRequest,
  TReportsPaginationResponse,
  TReportsRequest,
} from "../model";
import { axiosInstance, toListParams } from "@shared/api";

class ReportsService {
  async getReportsNotIncomedMonthsComissions({
    ...listParams
  }: TReportsRequest): Promise<TReportsPaginationResponse> {
    const response = await axiosInstance.get(
      `/reports/not-incomed-months-comissions`,
      {
        params: toListParams(listParams),
      },
    );
    return response.data;
  }

  async getReportsNotIncomedAdvancedComissions({
    ...listParams
  }: TReportsRequest): Promise<TReportsPaginationResponse> {
    const response = await axiosInstance.get(
      `/reports/not-incomed-advanced-comissions`,
      {
        params: toListParams(listParams),
      },
    );
    return response.data;
  }

  async getReportsNotIncomedPackageChangeComissions({
    ...listParams
  }: TReportsRequest): Promise<TReportsPaginationResponse> {
    const response = await axiosInstance.get(
      `/reports/not-incomed-package-change-comissions`,
      {
        params: toListParams(listParams),
      },
    );
    return response.data;
  }

  async getReportsErrorComcRequests({
    dateFrom,
    dateTo,
    ...listParams
  }: TReportsRequest): Promise<TReportsPaginationResponse> {
    const response = await axiosInstance.post(
      `/reports/error-comc-requests`,
      { dateFrom, dateTo },
      {
        params: toListParams(listParams),
      },
    );
    return response.data;
  }

  async getReportsCardIndexControl({
    dateFrom,
    dateTo,
    ...listParams
  }: TReportsCardIndexControlRequest): Promise<TReportsCardIndexControlPaginationResponse> {
    const response = await axiosInstance.post(
      `/reports/card-index-control`,
      { dateFrom, dateTo },
      {
        params: toListParams(listParams),
      },
    );
    return response.data;
  }

  async getReportsValidationErrorDocuments({
    dateFrom,
    dateTo,
    ...listParams
  }: TReportsRequest): Promise<TReportsPaginationResponse> {
    const response = await axiosInstance.post(
      `/reports/validation-error-documents`,
      { dateFrom, dateTo },
      {
        params: toListParams(listParams),
      },
    );
    return response.data;
  }

  async getReportsCreatedOrAcceptedDocuments({
    dateFrom,
    dateTo,
    ...listParams
  }: TReportsRequest): Promise<TReportsPaginationResponse> {
    const response = await axiosInstance.post(
      `/reports/created-or-accepted-documents`,
      { dateFrom, dateTo },
      {
        params: toListParams(listParams),
      },
    );
    return response.data;
  }

  async getReportStatistics(): Promise<IReportStatistics> {
    const response = await axiosInstance.get(
      `/reports/payment-schedule-statuses`,
    );
    return response.data;
  }

  async getReportStatisticsToday(): Promise<IReportStatisticsToday> {
    const response = await axiosInstance.get(
      `/reports/payment-schedule-statuses-today`,
    );
    return response.data;
  }
}

export const reportsService = new ReportsService();
