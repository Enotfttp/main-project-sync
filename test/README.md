# Тесты фронтенда (Vitest)

- **Запуск:** `npm test`, `npm run test:watch`, `npm run test:coverage`
- **Расположение:** `test/unit/...` — по областям (`app`, `entities`, `features`, `shared`, `widgets`)
- **Настройка:** `test/setup.ts`, конфиг `vitest.config.ts` в корне репозитория

Импорты из кода приложения через алиасы (`@shared`, `@entities`, `@features`, `@widgets`, …).

**Покрыто:** утилиты, `routesPath`, query keys (document, artemis tipp/ticket), фильтры, валидация модалок, JSON/типы для incoming message, мок `axios`.

**Снапшоты:** `test/unit/snapshots/` и `test/unit/widgets/__snapshots__/` — фиксируют стабильные структуры (`routesPath`, `requiredFromEventType`, `EMPTY_COMC_MESSAGE`, `flattenValidationErrors`). После намеренного изменения контракта обновить: `npx vitest run -u` (или `npm test -- -u`).
