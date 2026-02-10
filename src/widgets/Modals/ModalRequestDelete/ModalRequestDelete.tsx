import { ButtonGroupWrapper } from "./ModalRequestDelete.styled";
import { IModalRequestDeleteParams } from "./ModalRequestDelete.types";
import { Button, T } from "@admiral-ds/react-ui";
import {
  useDeleteRequestArtemisTipp,
  useDeleteRequestsArtemisTipp,
} from "@entities/artemisTipp/hooks";
import { useModalContext } from "@features/ModalRouting/ModalContext";

export const ModalRequestDelete = ({ id }: IModalRequestDeleteParams) => {
  const { closeModal } = useModalContext();
  const { mutateAsync: allDeleteAsync } = useDeleteRequestsArtemisTipp();
  const { mutateAsync: singleDeleteAsync } = useDeleteRequestArtemisTipp();

  const handleDelete = () => {
    if (!id) {
      allDeleteAsync();
    } else {
      singleDeleteAsync(id);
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
