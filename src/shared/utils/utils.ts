import { TableRow } from "@admiral-ds/react-ui";

export function uid(): string {
  return (performance.now().toString(36) + Math.random().toString(36)).replace(
    /\./g,
    "",
  );
}

export function additionalHover<T extends TableRow>(arr?: T[]): T[] | [] {
  return arr?.length
    ? arr.map((item) => ({
        ...item,
        hover: typeof item?.hover === "boolean" ? item.hover : true,
      }))
    : [];
}

export function addIdTableRowData<T, K extends keyof T>(
  field: K,
  arr?: T[],
): Array<T & { id: T[K] }> | [] {
  return arr?.length ? arr.map((item) => ({ ...item, id: item[field] })) : [];
}

/**
 * Метод для нормализации данных из UTC формата
 *
 * @param date Дата в UTC
 * @param withTime флаг от которого зависит какую дату возвращать с временем или нет
 */
export function normalizedDate(date: string, withTime?: boolean) {
  const newDate = new Date(date);
  const normalizedDate = newDate.toLocaleDateString();

  if (withTime) {
    const time = newDate.toLocaleTimeString().slice(0, -3);

    return `${normalizedDate} ${time}`;
  }

  return normalizedDate;
}

export const toLocalISOString = (date: Date) => {
  const pad = (n: number) => String(n).padStart(2, "0");
  const offsetMin = -date.getTimezoneOffset();
  const sign = offsetMin >= 0 ? "+" : "-";
  const offsetStr = `${sign}${pad(Math.floor(Math.abs(offsetMin) / 60))}:${pad(Math.abs(offsetMin) % 60)}`;
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.${String(date.getMilliseconds()).padStart(3, "0")}${offsetStr}`;
};
