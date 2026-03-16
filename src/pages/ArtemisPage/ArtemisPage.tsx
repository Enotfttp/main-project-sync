import { ButtonGroupWrapper, StyledArtemisPage } from "./ArtemisPage.styled";
import { TableSection } from "./components";
import { Button, T } from "@admiral-ds/react-ui";
import { useFilter } from "@features/Filter/useFilter";
import { useModalManager } from "@features/ModalRouting/useModalManager";
import * as React from "react";

const ArtemisPage = () => {
  const { tableKey } = useFilter();
  const { openModal } = useModalManager();

  const openRequestModal = (id?: string | number) => {
    openModal("modalRequestType", {
      params: { id: id ? String(id) : "new" },
    });
  };

  const openRequestDeleteModal = () => {
    openModal("modalRequestDelete", {});
  };

  // const openFileUploaderModal = () => {
  //   openModal("modalFileUploader", { title: "Загрузите файлы" });
  // };

  return (
    <StyledArtemisPage>
      <T font="Header/H1">Артемис</T>
      <ButtonGroupWrapper dimension="m">
        <Button dimension="m" onClick={() => openRequestModal()}>
          Создать новый запрос
        </Button>
        <Button
          dimension="m"
          appearance="danger"
          onClick={openRequestDeleteModal}
        >
          Удалить все запросы
        </Button>
        {/*TODO закоментировал на время*/}
        {/*<Button*/}
        {/*  dimension="m"*/}
        {/*  appearance="ghost"*/}
        {/*  onClick={openFileUploaderModal}*/}
        {/*>*/}
        {/*  Загрузить json*/}
        {/*</Button>*/}
      </ButtonGroupWrapper>
      <TableSection tableKey={tableKey} openRequestModal={openRequestModal} />
    </StyledArtemisPage>
  );
};

export default ArtemisPage;
