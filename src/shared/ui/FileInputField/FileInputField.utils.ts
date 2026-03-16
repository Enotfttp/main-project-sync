import type { FileAttributeProps } from "@admiral-ds/react-ui";

export const filesAreEqual = (a: File, b: File) =>
  a.name === b.name &&
  a.size === b.size &&
  a.type === b.type &&
  a.lastModified === b.lastModified;

export const generateFileId = () =>
  `file-${Date.now()}-${Math.random().toString(36).slice(2)}`;

export const createFileAttributes = (
  file: File,
): Omit<FileAttributeProps, "onCloseIconClick"> => {
  const imageURL = file.type.startsWith("image")
    ? URL.createObjectURL(file)
    : undefined;
  return {
    fileId: generateFileId(),
    fileName: file.name.substring(0, file.name.lastIndexOf(".")) || file.name,
    fileType: file.type,
    fileSize: file.size,
    status: "Uploaded",
    previewImageURL: imageURL,
    onPreviewIconClick: imageURL
      ? () => window.open(imageURL, "_blank")
      : undefined,
  };
};
