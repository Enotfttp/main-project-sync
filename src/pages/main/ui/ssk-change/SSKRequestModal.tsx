import { Button } from "@admiral-ds/react-ui";
import { Modal } from "@shared/ui";
import { FC } from "react";

interface IProps {
  handleReturn: () => void;
  handleClose: () => void;
}

export const SSKRequestModal: FC<IProps> = ({ handleReturn, handleClose }) => {
  return (
    <Modal
      isOpen
      dimension="s"
      onClose={handleReturn}
      actions={
        <>
          <Button
            type="button"
            appearance="primary"
            dimension="m"
            onClick={handleReturn}
          >
            Вернуться
          </Button>
          <Button
            type="button"
            appearance="secondary"
            dimension="m"
            onClick={handleClose}
          >
            Выйти
          </Button>
        </>
      }
    >
      Выйти без обновления счёта?
    </Modal>
  );
};
