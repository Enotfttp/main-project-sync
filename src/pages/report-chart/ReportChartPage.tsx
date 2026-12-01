import { toSlices } from "./lib/chart";
import { Charts, Donut, List, PeriodModal } from "./ui";
import {
  useGetReportStatistics,
  useGetReportStatisticsToday,
} from "@entities/report/api/hook";
import { useModal } from "@features/modal";
import { normalizedDate } from "@shared/lib";
import { Container, Page, PageBack } from "@shared/ui";
import { FC } from "react";
import { useNavigate } from "react-router-dom";

const ReportChartPage: FC = () => {
  const navigate = useNavigate();
  const { id: link, open, close } = useModal();
  const { data: statuses } = useGetReportStatistics();
  const { data: today } = useGetReportStatisticsToday();

  const handleConfirm = ({
    dateFrom,
    dateTo,
  }: {
    dateFrom: IsoDate;
    dateTo: IsoDate;
  }) => {
    navigate({
      pathname: link,
      search: new URLSearchParams({ dateFrom, dateTo }).toString(),
    });
  };

  return (
    <>
      <Page>
        <PageBack />
        <Container>
          <Charts>
            <Donut
              title={`Графики по поступившим комиссиям с ${normalizedDate(statuses?.startDate)} по ${normalizedDate(statuses?.endDate)}`}
              slices={toSlices(statuses)}
            />
            <Donut
              title="Графики по комиссиям с действующим периодом оплаты"
              slices={toSlices(today)}
            />
          </Charts>
          <List openModal={open} />
        </Container>
      </Page>
      {link && <PeriodModal onClose={close} onConfirm={handleConfirm} />}
    </>
  );
};

export default ReportChartPage;
