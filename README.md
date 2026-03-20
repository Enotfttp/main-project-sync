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

<h2>Для запуска автогенерации react-query нужно использовать команды</h2>
# Все теги 
```
npm run generate-api
```
# Только один тег
```
ORVAL_TAG="artemis/ticket-response-messages" npm run generate-api:tag
```

Команда сборки bff
```
mvn -f server/pom.xml package -q -DskipTests
```
