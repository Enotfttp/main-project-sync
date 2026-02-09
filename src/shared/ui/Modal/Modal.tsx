import type { ModalProps } from "@admiral-ds/react-ui";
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

interface IModal extends Omit<ModalProps, "children"> {
  isOpen: boolean;
  setClose: (value: boolean) => void;
  title?: string;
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
          {title && (
            <ModalTitle id="modal-title">
              <T font="Header/H2">{title}</T>
            </ModalTitle>
          )}
          <ModalContent>{children.contentChildren}</ModalContent>
          {children?.btnChildren && (
            <ModalButtonPanel>{children.btnChildren}</ModalButtonPanel>
          )}
        </ModalTemplate>
      )}
    </ThemeProvider>
  );
};
