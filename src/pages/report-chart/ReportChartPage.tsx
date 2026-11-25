import { List, PeriodModal } from "./ui";
import { useModal } from "@features/modal";
import { Container, Page, PageBack } from "@shared/ui";
import { FC } from "react";
import { useNavigate } from "react-router-dom";

const ReportChartPage: FC = () => {
  const navigate = useNavigate();
  const { id: link, open, close } = useModal();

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
          ReportChartPage
          <List openModal={open} />
        </Container>
      </Page>
      {link && <PeriodModal onClose={close} onConfirm={handleConfirm} />}
    </>
  );
};

export default ReportChartPage;
