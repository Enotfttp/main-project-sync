import { Details, IdLink, Line } from "./MissingDocumentsRow.styled";
import { T, TableRow } from "@admiral-ds/react-ui";
import { IReportInfo } from "@entities/report/model";
import { resolveChildPath } from "@shared/lib";
import { MouseEvent } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";

const stopRowClick = (event: MouseEvent<HTMLAnchorElement>) => {
  event.stopPropagation();
};

export const MissingDocumentsDetails = (row: TableRow) => {
  const { requestId, scheduleSourceGuid } = row as unknown as IReportInfo;
  const { pathname } = useLocation();

  const handleScheduleInfoRedirect = () => {
    const scheduleInfoPath = resolveChildPath(pathname, "scheduleInfo", {
      id: requestId,
      idSchedule: scheduleSourceGuid,
    });

    if (scheduleInfoPath) return scheduleInfoPath;
    return "";
  };

  const handleRequestInfoRedirect = () => {
    const requestInfoPath = resolveChildPath(pathname, "requestInfo", {
      idRequest: requestId,
    });
    if (!requestInfoPath) return "";
    return requestInfoPath;
  };

  return (
    <Details>
      <Line>
        <T font="Body/Body 2 Long">Идентификатор запроса:</T>
        <IdLink
          as={RouterLink}
          to={handleRequestInfoRedirect()}
          dimension="s"
          appearance="primary"
          onClick={stopRowClick}
        >
          {requestId}
        </IdLink>
      </Line>
      <Line>
        <T font="Body/Body 2 Long">Идентификатор графика:</T>
        <IdLink
          as={RouterLink}
          to={handleScheduleInfoRedirect()}
          dimension="s"
          appearance="primary"
          onClick={stopRowClick}
        >
          {scheduleSourceGuid}
        </IdLink>
      </Line>
    </Details>
  );
};
