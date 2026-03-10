import { ButtonGroupWrapper } from "./ModalRequestDelete.styled";
import { IModalRequestDeleteParams } from "./ModalRequestDelete.types";
import { Button, T } from "@admiral-ds/react-ui";
import { getGetReceiveMessagesRequestQueryKey } from "@entities/artemis-ticket-response-messages";
import {
  useDeleteClearTippResponse,
  useDeleteClearTippResponseQueue,
} from "@entities/artemis-tipp-incoming-messages";
import { useModalContext } from "@features/ModalRouting/ModalContext";
import { useQueryClient } from "@tanstack/react-query";

export const ModalRequestDelete = ({ id }: IModalRequestDeleteParams) => {
  const queryClient = useQueryClient();

  const { closeModal } = useModalContext();
  const { mutateAsync: allDeleteAsync } = useDeleteClearTippResponseQueue({
    mutation: {
      onSuccess: () =>
        queryClient.invalidateQueries({
          queryKey: getGetReceiveMessagesRequestQueryKey(),
        }),
    },
  });
  const { mutateAsync: singleDeleteAsync } = useDeleteClearTippResponse({
    mutation: {
      onSuccess: () =>
        queryClient.invalidateQueries({
          queryKey: getGetReceiveMessagesRequestQueryKey(),
        }),
    },
  });

  const handleDelete = () => {
    if (!id) {
      allDeleteAsync();
    } else {
      singleDeleteAsync({ id });
    }
    closeModal();
  };

  return (
    <>
      <T font="Header/H4">
        {!id
          ? "Вы точно хотите удалить все запросы?"
          : "Вы точно хотите удалить  запрос?"}
      </T>
      <ButtonGroupWrapper>
        <Button appearance="success" dimension="m" onClick={() => closeModal()}>
          Нет
        </Button>
        <Button appearance="danger" dimension="m" onClick={handleDelete}>
          Удалить
        </Button>
      </ButtonGroupWrapper>
    </>
  );
};
