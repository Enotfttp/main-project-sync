export const PackageStatus = {
  CREATED: "Создан",
  ACTIVE: "В процессе оплаты",
  INACTIVE: "Оплата завершена",
  DISABLED: "Отключён",
} as const;

export type TPackageStatus = keyof typeof PackageStatus;

export const mapPackageStatus = (status: TPackageStatus) =>
  PackageStatus[status];
