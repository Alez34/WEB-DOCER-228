# WEB-DOCER-228

Простое веб-приложение без базы данных. Фронтенд на HTML и JavaScript запрашивает сообщение у бэкенда на Node.js. Nginx отдаёт страницу и передаёт запросы к API в контейнер бэкенда.

## Запуск

В корне репозитория выполните:

```sh
docker compose up --build
```

Откройте [http://localhost:8080](http://localhost:8080) и нажмите «Получить сообщение».

API доступен по адресу [http://localhost:8080/api/message](http://localhost:8080/api/message).

Чтобы остановить приложение, выполните `docker compose down`.
