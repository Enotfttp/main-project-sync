import { requiredFieldsFromEventType } from "./components/AllFields/fields";
import {
  ComcRequestContentDtoEventType,
  IncomingMessageDto,
} from "@entities/artemis-tipp-incoming-messages";
import { required } from "@shared/utils/validate";

export const validate = (
  values: Partial<IncomingMessageDto>,
  selectedEventType: ComcRequestContentDtoEventType | undefined,
) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const errors: any = {};

  if (!values.comcMessages || values.metadata) {
    return errors;
  }

  errors.comcMessages = [];

  values.comcMessages.forEach((message, index) => {
    const currentEventType = selectedEventType || message.eventType;

    const requiredFields = requiredFieldsFromEventType(
      "test",
      currentEventType,
    );

    const messageErrors = validateObject(
      requiredFields,
      message,
      currentEventType,
    );
    if (Object.keys(messageErrors).length > 0) {
      errors.comcMessages[index] = messageErrors;
    }
  });

  errors.comcMessages = errors.comcMessages.filter(Boolean);
  if (errors.comcMessages.length === 0) {
    delete errors.comcMessages;
  }
  return errors;
};

const validateObject = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fieldConfig: any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any,
  selectedEventType?: ComcRequestContentDtoEventType,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): any => {
  const errors = {};
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Object.entries(fieldConfig).forEach(([key, config]: [string, any]) => {
    const fieldValue = value?.[key];

    // Определяем, обязательно ли поле
    const isRequired = selectedEventType ? true : config.required;

    // Если есть includeField - рекурсивно валидируем вложенный объект
    if (Array.isArray(fieldValue) && config?.includeField) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const arrayErrors: any = [];

      fieldValue.forEach((item, index) => {
        const itemErrors = validateObject(
          config.includeField,
          item,
          selectedEventType,
        );
        if (Object.keys(itemErrors).length > 0) {
          arrayErrors[index] = itemErrors;
        }
      });

      if (arrayErrors.length > 0) {
        errors[key] = arrayErrors;
      }
    } else if (config?.includeField) {
      const nestedErrors = validateObject(
        config.includeField,
        fieldValue,
        selectedEventType,
      );
      if (Object.keys(nestedErrors).length > 0) {
        errors[key] = nestedErrors;
      }
    }
    // Обычное поле - проверяем только если оно обязательное
    else if (isRequired && !fieldValue && fieldValue !== 0) {
      errors[key] = required(fieldValue);
    }
  });

  return errors;
};
