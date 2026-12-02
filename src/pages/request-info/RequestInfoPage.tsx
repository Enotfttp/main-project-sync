import { RequestInfo, RequestMessage } from "./ui";
import { Button } from "@admiral-ds/react-ui";
import { useModal } from "@features/modal";
import { resolveChildPath } from "@shared/lib";
import { PageBack } from "@shared/ui";
import {
  InfoPage,
  InfoPageActions,
  InfoPageContainer,
} from "@shared/ui/page/Page";
import { FC } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

export const RequestInfoPage: FC = () => {
  const { idRequest } = useParams();
  const { id: idMessage, open, close } = useModal();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  if (!idRequest) throw new Error("Нет id запроса");

  const handleRequestHistoryRedirect = () => {
    const requestHistoryPath = resolveChildPath(pathname, "history", {
      idHistory: idRequest,
    });

    if (requestHistoryPath) return navigate(requestHistoryPath);
  };

  return (
    <>
      <InfoPage>
        <PageBack />
        <InfoPageContainer>
          <RequestInfo id={idRequest} onOpenMessage={() => open(idRequest)} />
        </InfoPageContainer>
        <InfoPageActions>
          <Button
            type="button"
            appearance="primary"
            dimension="m"
            onClick={handleRequestHistoryRedirect}
          >
            Получить историю запроса
          </Button>
        </InfoPageActions>
      </InfoPage>
      {idMessage && <RequestMessage id={idMessage} onClose={close} />}
    </>
  );
};

export default RequestInfoPage;
