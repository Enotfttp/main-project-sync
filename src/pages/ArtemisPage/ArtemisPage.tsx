import { ButtonGroupWrapper, StyledArtemisPage } from "./ArtemisPage.styled";
import { TableSection } from "./components";
import { Button, T } from "@admiral-ds/react-ui";
import { useFilter } from "@features/Filter/useFilter";
import { useModalManager } from "@features/ModalRouting/useModalManager";
import * as React from "react";

const ArtemisPage = () => {
  const { handleResetFilters, handleApplyFilters, filters, tableKey } =
    useFilter();
  const { openModal } = useModalManager();

  const addNewRequest = () => {
    openModal("addRequestType", {
      params: { id: "new" },
    });
  };

  return (
    <StyledArtemisPage>
      <T font="Header/H1">Артемис</T>
      <ButtonGroupWrapper dimension="m">
        <Button onClick={addNewRequest}>Создать новый запрос</Button>
        <Button>Отправить дефолтный запрос</Button>
      </ButtonGroupWrapper>
      <TableSection tableKey={tableKey} filters={filters} />
    </StyledArtemisPage>
  );
};

export default ArtemisPage;
