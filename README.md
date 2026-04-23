# User API with PostgreSQL

Простой API для управления списком пользователей на Node.js + Express + PostgreSQL.

## Установка

1. Скопируйте `.env.example` в `.env` и заполните `DATABASE_URL`.
2. Установите зависимости:

```bash
npm install
```

3. Создайте таблицу в PostgreSQL:

```bash
psql "$DATABASE_URL" -f schema.sql
```

4. Запустите сервер:

```bash
npm start
```

## Маршруты

- `POST /api/users` — создать пользователя
- `GET /api/users` — получить список пользователей
- `GET /api/users/:id` — получить пользователя по ID
- `PATCH /api/users/:id` — обновить пользователя
- `DELETE /api/users/:id` — удалить пользователя

## Пример тела запроса для создания

```json
{
  "first_name": "Ivan",
  "last_name": "Ivanov",
  "age": 30
}
```
