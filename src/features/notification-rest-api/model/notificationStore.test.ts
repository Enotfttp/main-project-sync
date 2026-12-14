// Тесты для хранилища уведомлений (notificationStore): проверяют базовые операции добавления, удаления и очистки
import { useNotificationStore } from "./notificationStore";
import {
  notifyRestError,
  notifyRestSuccess,
} from "@features/notification-rest-api";

describe("notificationStore", () => {
  beforeEach(() => {
    // Очистка состояния хранилища перед каждым тестом
    useNotificationStore.getState().clear();
  });

  it("push добавляет элемент с id и createdAt, не удаляет предыдущие", () => {
    // Проверяет, что push() добавляет новое уведомление в конец массива, сохраняя старые,
    // и генерирует уникальный id и временнУю метку createdAt
    const first = useNotificationStore.getState().push({
      status: "error",
      title: "Ошибка",
      body: "Текст",
    });
    const second = useNotificationStore.getState().push({
      status: "error",
      title: "Ошибка 2",
      body: "Текст 2",
    });

    const state = useNotificationStore.getState();
    expect(state.notifications.length).toBe(2);
    expect(first).toBeDefined();
    expect(second).toBeDefined();
    expect(first).not.toEqual(second); // Уникальность id
    expect(state.notifications[0].createdAt).toBeTypeOf("number");
    expect(state.notifications[1].createdAt).toBeTypeOf("number");
  });

  it("remove удаляет только указанный элемент", () => {
    // Проверяет, что remove(id) удаляет только элемент с заданным id, не затрагивая другие
    const firstId = useNotificationStore.getState().push({
      status: "error",
      title: "Ошибка",
      body: "Текст",
    });
    const secondId = useNotificationStore.getState().push({
      status: "error",
      title: "Ошибка 2",
      body: "Текст 2",
    });

    useNotificationStore.getState().remove(firstId);
    const state = useNotificationStore.getState();
    expect(state.notifications.length).toBe(1);
    expect(state.notifications[0].id).toBe(secondId); // Остался только второй элемент
  });

  it("remove с несуществующим id не меняет список", () => {
    // Проверяет, что попытка удалить несуществующий id не приводит к изменению состояния
    useNotificationStore.getState().push({
      status: "error",
      title: "Ошибка",
      body: "Текст",
    });
    const initialLength = useNotificationStore.getState().notifications.length;
    useNotificationStore.getState().remove("нет"); // Несуществующий id
    const state = useNotificationStore.getState();
    expect(state.notifications.length).toBe(initialLength);
  });

  it("clear очищает список", () => {
    // Проверяет, что clear() полностью удаляет все уведомления
    useNotificationStore.getState().push({
      status: "error",
      title: "Ошибка",
      body: "Текст",
    });
    useNotificationStore.getState().clear();
    const state = useNotificationStore.getState();
    expect(state.notifications.length).toBe(0);
  });
});

// Тесты для API-функций уведомлений (api.ts): проверяют логику формирования и дедупликации уведомлений
describe("api", () => {
  beforeEach(() => {
    // Очистка хранилища и настройка фейкового таймера для тестирования задержек
    useNotificationStore.getState().clear();
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-06-15T00:00:00.000Z")); // Фиксированная дата для стабильности
  });

  afterEach(() => {
    // Восстановление реальных таймеров после каждого теста
    jest.useRealTimers();
  });

  it("notifyRestError с errorCode 404 и errorMessage добавляет уведомление", () => {
    // Проверяет корректное формирование уведомления при наличии errorCode и errorMessage
    notifyRestError({
      response: {
        data: {
          errorCode: 404,
          errorMessage: "Нет",
        },
      },
    });

    const state = useNotificationStore.getState();
    expect(state.notifications.length).toBe(1);
    expect(state.notifications[0]).toEqual({
      id: expect.any(String),
      status: "error",
      title: "Ошибка 404", // Формируется как "Ошибка " + errorCode
      body: "Нет",
      createdAt: expect.any(Number),
    });
  });

  it("повторный notifyRestError с тем же объектом через 1000 мс не добавляет дубль", () => {
    // Проверяет дедупликацию: одинаковые ошибки в течение 2 секунд подавляются
    const error = {
      response: {
        data: {
          errorCode: 404,
          errorMessage: "Нет",
        },
      },
    };

    notifyRestError(error);
    jest.advanceTimersByTime(1000); // Прошло 1 сек — ещё в пределах таймаута
    notifyRestError(error);

    const state = useNotificationStore.getState();
    expect(state.notifications.length).toBe(1); // Дубль не добавлен
  });

  it("notifyRestError с тем же объектом через 2000 мс добавляет новое уведомление", () => {
    // Проверяет, что после истечения 2 секунд дубль разрешён
    const error = {
      response: {
        data: {
          errorCode: 404,
          errorMessage: "Нет",
        },
      },
    };

    notifyRestError(error);
    jest.advanceTimersByTime(2000); // Прошло 2 сек — таймаут истёк
    notifyRestError(error);

    const state = useNotificationStore.getState();
    expect(state.notifications.length).toBe(2); // Добавлено новое уведомление
  });

  it("notifyRestError(undefined) использует стандартные title и body", () => {
    // Проверяет поведение при отсутствии ответа — используется дефолтное сообщение
    notifyRestError(undefined);

    const state = useNotificationStore.getState();
    expect(state.notifications.length).toBe(1);
    expect(state.notifications[0]).toEqual({
      id: expect.any(String),
      status: "error",
      title: "Ошибка запроса",
      body: "Ошибка запроса",
      createdAt: expect.any(Number),
    });
  });

  it("errorCode: 0 не считается статусом, использует стандартные title и body", () => {
    // Проверяет, что errorCode === 0 не интерпретируется как HTTP-статус, а обрабатывается как ошибка запроса
    notifyRestError({
      response: {
        data: {
          errorCode: 0,
          errorMessage: "Нет",
        },
      },
    });

    const state = useNotificationStore.getState();
    expect(state.notifications.length).toBe(1);
    expect(state.notifications[0]).toEqual({
      id: expect.any(String),
      status: "error",
      title: "Ошибка запроса", // Не "Ошибка 0"
      body: "Нет",
      createdAt: expect.any(Number),
    });
  });

  it("errorMessage с объектом сериализуется в JSON", () => {
    // Проверяет, что если errorMessage — не строка, а объект, он корректно сериализуется
    notifyRestError({
      response: {
        data: {
          errorCode: 404,
          errorMessage: { code: 1 },
        },
      },
    });

    const state = useNotificationStore.getState();
    expect(state.notifications.length).toBe(1);
    expect(state.notifications[0].body).toBe(JSON.stringify({ code: 1 })); // Сериализация в строку
  });

  it("notifyRestSuccess добавляет уведомление успеха", () => {
    // Проверяет формирование уведомления об успешном запросе
    notifyRestSuccess();

    const state = useNotificationStore.getState();
    expect(state.notifications.length).toBe(1);
    expect(state.notifications[0]).toEqual({
      id: expect.any(String),
      status: "success",
      title: "Успех",
      body: "Запрос выполнен успешно",
      createdAt: expect.any(Number),
    });
  });
});
