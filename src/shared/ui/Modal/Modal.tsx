import type { FontName, ModalProps } from "@admiral-ds/react-ui";
import {
  LIGHT_THEME,
  Modal as ModalTemplate,
  ModalButtonPanel,
  ModalContent,
  ModalTitle,
  T,
} from "@admiral-ds/react-ui";
import * as React from "react";
import { ThemeProvider } from "styled-components";
import styled from "styled-components";

const ScrollableContent = styled.div`
  max-height: min(75vh, 700px);
  overflow-y: auto;
  overflow-x: hidden;
`;

interface IModal extends Omit<ModalProps, "children"> {
  isOpen: boolean;
  setClose: (value: boolean) => void;
  title?: string;
  titleFont?: FontName;
  children: {
    contentChildren: React.ReactNode;
    btnChildren?: React.ReactNode;
  };
}

export const Modal = ({
  isOpen,
  setClose,
  children,
  title,
  titleFont = "Header/H2",
  ...props
}: IModal) => {
  return (
    <ThemeProvider theme={LIGHT_THEME}>
      {isOpen && (
        <ModalTemplate
          {...props}
          onClose={() => {
            setClose(false);
          }}
          aria-labelledby="modal-title"
        >
          <ModalTitle style={{ marginBottom: "20px" }} id="modal-title">
            <T font={titleFont}>{title}</T>
          </ModalTitle>
          <ModalContent>
            <ScrollableContent>{children.contentChildren}</ScrollableContent>
          </ModalContent>
          {children?.btnChildren && (
            <ModalButtonPanel>{children.btnChildren}</ModalButtonPanel>
          )}
        </ModalTemplate>
      )}
    </ThemeProvider>
  );
};
