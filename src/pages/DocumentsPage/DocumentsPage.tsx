import { TableSection } from "./components";
import { StyledDocumentsPage, StyledSearchBlock } from "./DocumentsPage.styled";
import { T } from "@admiral-ds/react-ui";
import { Search } from "@shared/ui";
import { StyledChip } from "@shared/ui/Search/Search.styled";
import * as React from "react";
import { useState } from "react";

const DocumentsPage = () => {
  const [listValue, setListValue] = useState<
    React.ComponentProps<typeof StyledChip>[]
  >([]);
  return (
    <StyledDocumentsPage>
      <T font="Header/H1">Документы</T>
      <StyledSearchBlock>
        <Search
          listValue={listValue}
          setListValue={setListValue}
          dimension="m"
          label="Поиск по documentSourceGuid"
          placeholder="Введите documentSourceGuid"
        />
      </StyledSearchBlock>
      <TableSection listValue={listValue} />
    </StyledDocumentsPage>
  );
};

export default DocumentsPage;
