import { requiredFieldsFromEventType } from "./components/AllFields/fields";
import {
  ComcRequestContentDtoEventType,
  IncomingMessageDto,
} from "@entities/artemis-tipp-incoming-messages";
import { TValue } from "@features/Fields/RenderFields.types";
import { required } from "@shared/utils/validate";

const METADATA_REQUIRED = "Данное поле обязательное";

export const validate = (
  values: Partial<IncomingMessageDto>,
  selectedEventType: ComcRequestContentDtoEventType | undefined,
) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const errors: Record<string, unknown> = {};

  // Валидация metadata
  if (values.metadata) {
    const metadataErrors: Record<string, string | undefined> = {};
    metadataErrors.uuid = required(values.metadata.uuid);
    metadataErrors.timestamp = required(values.metadata.timestamp);
    metadataErrors.systemCode = required(values.metadata.systemCode);
    const hasMetadataErrors = Object.values(metadataErrors).some(Boolean);
    if (hasMetadataErrors) {
      errors.metadata = metadataErrors;
    }
  } else {
    errors.metadata = {
      uuid: METADATA_REQUIRED,
      timestamp: METADATA_REQUIRED,
      systemCode: METADATA_REQUIRED,
    };
  }

  // Валидация comcMessages — требуется хотя бы одно сообщение
  if (!values.comcMessages || values.comcMessages.length === 0) {
    errors.comcMessages = "Добавьте хотя бы одно сообщение";
    return errors;
  }

  const comcMessagesErrors: Record<number, unknown> = [];

  values.comcMessages.forEach((message, index) => {
    const currentEventType = selectedEventType || message.eventType;

    const requiredFields = requiredFieldsFromEventType(
      `comcMessages.${index}`,
      currentEventType,
    );

    const messageErrors = validateObject(
      requiredFields,
      message as unknown as Record<string, unknown>,
      currentEventType,
    );
    if (Object.keys(messageErrors).length > 0) {
      comcMessagesErrors[index] = messageErrors;
    }
  });

  const hasComcErrors = Object.keys(comcMessagesErrors).length > 0;
  if (hasComcErrors) {
    errors.comcMessages = comcMessagesErrors;
  }

  return errors;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const validateObject = (
  fieldConfig: Record<string, any>,
  value: Record<string, unknown> | undefined,
  selectedEventType?: ComcRequestContentDtoEventType,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): any => {
  const errors: Record<string, unknown> = {};

  Object.entries(fieldConfig).forEach(([key, config]) => {
    const fieldValue = value?.[key];
    const isRequired = config.required === true;

    // Обязательный массив (paymentSchedule, paymentSchedules)
    if (Array.isArray(fieldValue) && config?.includeField) {
      if (isRequired && fieldValue.length === 0) {
        errors[key] = required([]);
        return;
      }

      const arrayErrors: unknown[] = [];
      fieldValue.forEach((item, idx) => {
        const itemErrors = validateObject(
          config.includeField,
          item as Record<string, unknown>,
          selectedEventType,
        );
        if (Object.keys(itemErrors).length > 0) {
          arrayErrors[idx] = itemErrors;
        }
      });

      if (arrayErrors.length > 0) {
        errors[key] = arrayErrors;
      }
    } else if (config?.includeField) {
      const nestedErrors = validateObject(
        config.includeField,
        fieldValue as Record<string, unknown>,
        selectedEventType,
      );
      if (Object.keys(nestedErrors).length > 0) {
        errors[key] = nestedErrors;
      }
    } else if (isRequired) {
      const error = required(fieldValue as TValue | undefined);
      if (error) {
        errors[key] = error;
      }
    }
  });

  return errors;
};
