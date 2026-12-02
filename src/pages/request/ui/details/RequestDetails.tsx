import { ModalButtonBlock } from "./RequestDetailds.styled";
import { RequestMessage } from "./RequestMessage";
import { ServiceErrorSolid, ServiceInfoSolid } from "@admiral-ds/icons";
import { Button, Link } from "@admiral-ds/react-ui";
import { routesPath } from "@app/routes";
import { useGetRequest } from "@entities/request/api/hook";
import { mapEventType, mapResultType } from "@entities/request/model";
import { RequestStatusTag } from "@entities/request/ui";
import { Modal } from "@features/modal";
import { normalizedDate, resolveChildPath } from "@shared/lib";
import { InfoRow, SectionInfo } from "@shared/ui";
import { FC, useEffect, useState } from "react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";

interface IProps {
  id: string;
  onClose: () => void;
}

const RequestInfo: FC<{ id: string; onOpenMessage: () => void }> = ({
  id,
  onOpenMessage,
}) => {
  const { data } = useGetRequest(id as UUID);
  const { pathname } = useLocation();

  const handleScheduleInfoRedirect = (scheduleSourceGuid: UUID) => {
    const scheduleInfoPath = resolveChildPath(pathname, "scheduleInfo", {
      id,
      idSchedule: scheduleSourceGuid,
    });

    if (scheduleInfoPath) return scheduleInfoPath;
    return "";
  };

  const handlePackageInfoRedirect = (packageSubscriptionId: number) => {
    const packageInfoPath = resolveChildPath(pathname, "packageInfo", {
      id,
      idPackage: String(packageSubscriptionId),
    });

    if (packageInfoPath) return packageInfoPath;
    return "";
  };

  const handleOptionInfoRedirect = (optionSubscriptionId: number) => {
    const optionInfoPath = resolveChildPath(pathname, "optionInfo", {
      id,
      idOption: String(optionSubscriptionId),
    });

    if (optionInfoPath) return optionInfoPath;
    return "";
  };

  return (
    <>
      <SectionInfo title="Основная информация" icon={<ServiceInfoSolid />}>
        <InfoRow label="Идентификатор запроса">{data.requestId}</InfoRow>
        <InfoRow label="Идентификатор графика оплат">
          <Link
            as={RouterLink}
            to={handleScheduleInfoRedirect(data.scheduleSourceGuid)}
            dimension="s"
            appearance="primary"
          >
            {data.scheduleSourceGuid}
          </Link>
        </InfoRow>
        <InfoRow label="Идентификатор пакета услуг">
          <Link
            as={RouterLink}
            to={handlePackageInfoRedirect(data.packageSubscriptionId)}
            dimension="s"
            appearance="primary"
          >
            {data.packageSubscriptionId}
          </Link>
        </InfoRow>
        {data?.optionSubscriptionId && (
          <InfoRow label="Идентификатор дополнительной опцииг">
            <Link
              as={RouterLink}
              to={handleOptionInfoRedirect(data.optionSubscriptionId)}
              dimension="s"
              appearance="primary"
            >
              {data.optionSubscriptionId}
            </Link>
          </InfoRow>
        )}

        <InfoRow label="Дата поступления запроса">
          {normalizedDate(data.requestDate)}
        </InfoRow>
        <InfoRow label="Дата создания запроса в ТиПП">
          {normalizedDate(data.requestCreated)}
        </InfoRow>
        <InfoRow label="Тип события">{mapEventType(data.eventType)}</InfoRow>
        <InfoRow label="Статус запроса">
          <RequestStatusTag status={data.requestStatus} />
        </InfoRow>
        <InfoRow label="Результат обработки запроса">
          {data.resultType ? mapResultType(data.resultType) : null}
        </InfoRow>
        <InfoRow label="Номер счёта ССК">{data.accountCode}</InfoRow>
        <InfoRow label="Сообщение">
          <Button
            type="button"
            appearance="secondary"
            dimension="s"
            onClick={onOpenMessage}
          >
            Посмотреть
          </Button>
        </InfoRow>
      </SectionInfo>

      <SectionInfo title="Ошибки и логи" icon={<ServiceErrorSolid />}>
        <InfoRow label="Код ошибки">{data?.errorCode}</InfoRow>
        <InfoRow label="Текст ошибки">{data?.errorMessage}</InfoRow>
        <InfoRow label="Дата создания записи">
          {normalizedDate(data.createdAt)}
        </InfoRow>
        <InfoRow label="Дата обновления записи">
          {normalizedDate(data.updatedAt)}
        </InfoRow>
      </SectionInfo>
    </>
  );
};

export const RequestDetails: FC<IProps> = ({ id, onClose }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [isMessageOpen, setMessageOpen] = useState(false);

  const handleRedirect = () => {
    const requestHistoryPath = resolveChildPath(pathname, "history", {
      idHistory: id,
    });

    if (requestHistoryPath) navigate(requestHistoryPath);
  };

  useEffect(() => {
    setMessageOpen(false);
  }, [id]);

  return (
    <>
      <Modal
        isOpen
        onClose={onClose}
        dimension="xl"
        title={routesPath.request.detail.label}
        actions={
          <ModalButtonBlock>
            <Button
              type="button"
              appearance="primary"
              dimension="m"
              onClick={handleRedirect}
            >
              Получить историю запроса
            </Button>
            <Button
              type="button"
              appearance="secondary"
              dimension="m"
              onClick={onClose}
            >
              Закрыть
            </Button>
          </ModalButtonBlock>
        }
      >
        <RequestInfo id={id} onOpenMessage={() => setMessageOpen(true)} />
      </Modal>
      {isMessageOpen && (
        <RequestMessage id={id} onClose={() => setMessageOpen(false)} />
      )}
    </>
  );
};
