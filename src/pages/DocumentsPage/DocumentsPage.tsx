import { TableSection } from "./components";
import { StyledDocumentsPage } from "./DocumentsPage.styled";
import { T } from "@admiral-ds/react-ui";
import * as React from "react";

const DocumentsPage = () => {
  return (
    <StyledDocumentsPage>
      <T font="Header/H1">Документы</T>
      <TableSection />
    </StyledDocumentsPage>
  );
};

export default DocumentsPage;
