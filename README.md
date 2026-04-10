## ms-coms-ul-paketi-uslug-frontend

<h2>UI для удобного взаимодействия с сервисом моков</h2>

Запуск проекта

```
npm i & npm run dev
```

Версия Node

```
21.5.0
```

## Тесты (Vitest)

Тесты в папке `test/` (`test/unit/...`). Команды: `npm test`, `npm run test:watch`, `npm run test:coverage`.

Снапшоты: при изменении ожидаемых структур данных выполните `npx vitest run -u` и закоммитьте обновлённые `*.snap`.

<h2>Для запуска автогенерации react-query нужно использовать команды</h2>
# Все теги 
```
npm run generate-api
```
# Только один тег
```
ORVAL_TAG="artemis/ticket-response-messages" npm run generate-api:tag
```
## BFF: проксирование на мок

BFF проксирует `/document` и `/artemis` на мок `http://ms-comc-service-package-mock:8080` (тот же namespace).

Команда сборки bff

```
mvn -f server/pom.xml package -q -DskipTests
```
