import { useModalContext } from "./ModalContext";
import {
  IModalAddRequestConfig,
  IModalDocumentConfig,
  IModalFileUploaderConfig,
  IModalRequestDeleteConfig,
  ModalAddRequest,
  ModalDocument,
  ModalFileUploader,
  ModalRequestDelete,
} from "@widgets/Modals";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface ModalConfig {
  modalRequestType: IModalAddRequestConfig;
  modalRequestDelete: IModalRequestDeleteConfig;
  modalFileUploader: IModalFileUploaderConfig;
  modalDocument: IModalDocumentConfig;
}

const modalConfig: ModalConfig = {
  modalRequestType: {
    component: ({ params }) => <ModalAddRequest {...params} />,
    title: "Новый запрос",
    customWidth: "70%",
  },
  modalRequestDelete: {
    component: ({ params }) => <ModalRequestDelete {...params} />,
    title: "",
    customWidth: "20%",
  },
  modalFileUploader: {
    component: ({ params }) => <ModalFileUploader {...params} />,
    title: "",
    customWidth: "50%",
  },
  modalDocument: {
    component: ({ params }) => <ModalDocument {...params} />,
    title: "Документ",
    customWidth: "50%",
  },
};

export const ModalRouteHandler = () => {
  const location = useLocation();
  const { openModal, closeModal } = useModalContext();
  const searchParams = new URLSearchParams(location.search);
  const modalName = searchParams.get("modal");

  useEffect(() => {
    if (modalName && modalConfig[modalName]) {
      const config = modalConfig[modalName];
      const params = Object.fromEntries(searchParams.entries());

      openModal(
        <config.component params={params} />,
        config.title,
        config.customWidth,
      );
    } else {
      closeModal();
    }
  }, [modalName, location.search]);

  return null;
};
