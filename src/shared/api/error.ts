export interface ApiError {
  response?: {
    data?: {
      errorCode?: string;
      errorMessage?: string;
    };
    status?: number;
    statusText?: string;
  };
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface ApiResponseError {
  errors?: ValidationError[];
  error?: string;
  message?: string;
}

const DEFAULT_ERROR_MESSAGE = "Не удалось выполнить запрос. Попробуйте ещё раз";

/**
 * Текст ошибки для пользователя. Берём сообщение бэкенда, иначе показываем
 * общий текст — сообщения axios на английском выводить не нужно.
 */
export const getErrorMessage = (error: unknown): string => {
  const { response } = (error ?? {}) as ApiError;

  return response?.data?.errorMessage ?? DEFAULT_ERROR_MESSAGE;
};

export const getErrorStatus = (error: unknown): number => {
  const response = (error as ApiError | undefined)?.response;
  const status = response?.status;

  if (typeof status === "number") return status;

  const errorCode = Number(response?.data?.errorCode);

  return Number.isInteger(errorCode) ? errorCode : 500;
};
