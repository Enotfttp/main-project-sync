import { checkIncomingMessageTypes } from "./checkIncomingMessageTypes";
import {
  ComcRequestContentDtoEventType,
  IncomingMessageDto,
} from "@entities/artemis-tipp-incoming-messages";
import { validate } from "@widgets/Modals/ModalAddRequest/validate";

export type ValidateJsonResult =
  | { success: true; data: IncomingMessageDto }
  | { success: false; parseError: string }
  | {
      success: false;
      validationErrors: Record<string, unknown>;
      typeErrors?: string[];
    };

/**
 * Парсит JSON-строку, проверяет типы по IncomingMessageDto и валидирует по requiredFromEventType.
 */
export const validateJsonIncomingMessage = (
  jsonText: string,
): ValidateJsonResult => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch (e) {
    return {
      success: false,
      parseError:
        e instanceof SyntaxError ? "Невалидный JSON" : "Ошибка парсинга",
    };
  }

  if (typeof parsed !== "object" || parsed === null) {
    return { success: false, parseError: "Ожидается объект" };
  }

  const typeErrors = checkIncomingMessageTypes(parsed);
  const values = parsed as Partial<IncomingMessageDto>;
  const selectedEventType = values.comcMessages?.[0]?.eventType as
    | ComcRequestContentDtoEventType
    | undefined;

  const validationErrors = validate(values, selectedEventType);
  const hasValidationErrors = Object.keys(validationErrors).length > 0;

  if (typeErrors.length === 0 && !hasValidationErrors) {
    return { success: true, data: values as IncomingMessageDto };
  }

  return {
    success: false,
    validationErrors,
    ...(typeErrors.length > 0 ? { typeErrors } : {}),
  };
};

/**
 * Превращает вложенный объект ошибок валидации в плоский список строк для отображения.
 */
export const flattenValidationErrors = (
  errors: Record<string, unknown>,
  prefix = "",
): string[] => {
  const lines: string[] = [];

  for (const [key, value] of Object.entries(errors)) {
    const path = prefix ? `${prefix}.${key}` : key;

    if (value === null || value === undefined) {
      continue;
    }

    if (typeof value === "string") {
      lines.push(`${path}: ${value}`);
      continue;
    }

    if (Array.isArray(value)) {
      value.forEach((item, idx) => {
        if (typeof item === "string") {
          lines.push(`${path}[${idx}]: ${item}`);
        } else if (item && typeof item === "object") {
          lines.push(
            ...flattenValidationErrors(
              item as Record<string, unknown>,
              `${path}[${idx}]`,
            ),
          );
        }
      });
      continue;
    }

    if (typeof value === "object") {
      lines.push(
        ...flattenValidationErrors(value as Record<string, unknown>, path),
      );
    }
  }

  return lines;
};
