import { TableSection } from "./components";
import {
  ButtonGroupWrapper,
  StyledDocumentsPage,
} from "./DocumentsPage.styled";
import { T } from "@admiral-ds/react-ui";
import * as React from "react";

const DocumentsPage = () => {
  return (
    <StyledDocumentsPage>
      <T font="Header/H1">Документы</T>
      <ButtonGroupWrapper dimension="m"></ButtonGroupWrapper>
      <TableSection />
    </StyledDocumentsPage>
  );
};

export default DocumentsPage;
