<<<<<<< HEAD
# Digital Store — Интернет-магазин электроники

> Проект выполнен в рамках дисциплины **«Фронтенд и бэкенд разработка»**, 4 семестр, 2025/2026 уч. год.

## Описание

Полнофункциональное веб-приложение интернет-магазина электроники, реализованное на **Express.js** (бэкенд) и **React** (фронтенд). Проект объединяет все практические занятия курса (1–12) в единое решение.

## Покрытие практических занятий

| № | Тема | Реализация |
|---|------|------------|
| 1 | CSS-препроцессоры (SASS) | `styles.scss` — переменные (`$bg`, `$primary`, ...), миксины (`@mixin card`, `@mixin button-variant`), вложенные селекторы |
| 2 | Express сервер, CRUD | `server.js` — Express-сервер с полным CRUD для товаров |
| 3 | JSON и внешние API | `server.js` — JSON-формат данных, REST API, тестирование через Postman / Swagger UI |
| 4 | API + React | `app.js`, `api-client.js` — React SPA, связка клиента и сервера через axios |
| 5 | Swagger (OpenAPI) | `server.js` — swagger-jsdoc + swagger-ui-express, JSDoc-аннотации для всех маршрутов, доступно по `/api-docs` |
| 6 | Контрольная работа №1 | Совокупность практик 1–5 |
| 7 | Подключение к БД | `server.js` — In-memory хранилище (массивы users, products) |
| 8 | JWT аутентификация | `server.js` — регистрация, вход, `authMiddleware`, защищённые маршруты |
| 9 | Refresh-токены | `server.js` — генерация refresh-токена, маршрут `/api/auth/refresh`, ротация токенов |
| 10 | Хранение токенов на фронтенде | `api-client.js` — localStorage, axios interceptors (request + response), автообновление токена |
| 11 | Доработка приложения | Полная интеграция фронтенда и бэкенда |
| 12 | Контрольная работа №2 | Совокупность практик 7–11 |

## Структура проекта (плоская, без вложенных папок)

```
├── server.js          — Бэкенд: Express + JWT + Swagger
├── api-client.js      — API-клиент (axios + interceptors)
├── app.js             — React SPA (компоненты, страницы)
├── index.html         — HTML-точка входа фронтенда
├── styles.scss        — SASS-стили (переменные, миксины, вложенность)
├── styles.css         — Скомпилированный CSS (генерируется из SCSS)
├── package.json       — Зависимости и скрипты
└── README.md          — Описание проекта
```

## API маршруты

### Аутентификация

| Метод | Путь | Описание | Защита |
|-------|------|----------|--------|
| POST | `/api/auth/register` | Регистрация пользователя | — |
| POST | `/api/auth/login` | Вход в систему | — |
| POST | `/api/auth/refresh` | Обновление пары токенов | — |
| GET | `/api/auth/me` | Текущий пользователь | JWT |

### Товары

| Метод | Путь | Описание | Защита |
|-------|------|----------|--------|
| GET | `/api/products` | Список всех товаров | — |
| POST | `/api/products` | Создать товар | JWT |
| GET | `/api/products/:id` | Получить товар по ID | JWT |
| PUT | `/api/products/:id` | Обновить товар | JWT |
| DELETE | `/api/products/:id` | Удалить товар | JWT |

## Карточка товара

Каждый товар содержит:
- **Название** (`name`)
- **Категория** (`category`)
- **Описание** (`description`)
- **Цена** (`price`)
- **Количество на складе** (`stock`)
- **Рейтинг** (`rating`) — опционально

Начальный каталог содержит **12 товаров** из категорий: Смартфоны, Ноутбуки, Наушники, Планшеты, Умные часы, Игровые консоли, Периферия.

## Установка и запуск

### 1. Установка зависимостей

```bash
npm install
```

### 2. Компиляция SASS → CSS (Практика 1)

```bash
npx sass styles.scss styles.css --style compressed
```

### 3. Запуск бэкенда (порт 3000)

```bash
node server.js
```

### 4. Открытие фронтенда

Откройте файл `index.html` в браузере, или запустите:

```bash
npx http-server . -p 3001 -c-1
```

Затем перейдите на `http://localhost:3001`.

### 5. Swagger UI

После запуска сервера документация доступна по адресу:

```
http://localhost:3000/api-docs
```

## Тестирование в Postman (Практика 3)

1. **GET** `http://localhost:3000/api/products` — список товаров
2. **POST** `http://localhost:3000/api/auth/register` — Body: `{"username":"test","password":"123"}`
3. **POST** `http://localhost:3000/api/auth/login` — Body: `{"username":"test","password":"123"}`
4. Скопировать `accessToken` из ответа
5. **POST** `http://localhost:3000/api/products` — Headers: `Authorization: Bearer <token>`, Body: `{"name":"Тест","category":"Тест","description":"Описание","price":999,"stock":5}`
6. **PUT** `http://localhost:3000/api/products/<id>` — обновление товара
7. **DELETE** `http://localhost:3000/api/products/<id>` — удаление товара
8. **POST** `http://localhost:3000/api/auth/refresh` — Body: `{"refreshToken":"<refresh_token>"}`

## Технологии

- **Backend**: Node.js, Express.js, jsonwebtoken, bcrypt, nanoid, cors, swagger-jsdoc, swagger-ui-express
- **Frontend**: React 18 (CDN), Axios (CDN), Babel (CDN)
- **Стили**: SASS (препроцессор) → CSS
=======
# Digital Store — Практические занятия 1–23

Интернет-магазин электроники. Fullstack-приложение на Node.js + React.

## Что добавлено в версии 2.0

| Практика | Тема | Что реализовано |
|----------|------|-----------------|
| П19 | Webpack vs Vite | `vite.config.js` с proxy, code splitting (manualChunks), tree-shaking, bundle-анализатор (`dist/stats.html`). Фронт мигрирован с CDN-скриптов на ES-модули. |
| П20 | Docker и Docker Compose | `Dockerfile` (multi-stage: frontend-builder → backend). `docker-compose.yml` с сервисами backend + nginx. |
| П22 | GraphQL и Apollo | GraphQL-сервер через `graphql` пакет на `/graphql`. Queries: `products`, `product(id)`, `stats`, `productsByCategory`. Mutations: `updateRating`, `updateStock`. Apollo Client на фронте, вкладка GraphQL Explorer в UI. |
| П23 | Docker + Nginx + HTTPS | `nginx/nginx.conf` — reverse proxy, HTTP→HTTPS редирект, self-signed сертификат. Скрипт `nginx/generate-certs.sh`. |

---

## Быстрый старт

### Локальная разработка (без Docker)

```bash
npm install
npm run dev        # запускает сервер (3000) + Vite dev-server (3001) одновременно
```

Открой: http://localhost:3001

### Production-сборка (Vite)

```bash
npm run build      # собирает фронт в dist/
# Анализ бандла:
open dist/stats.html
```

### Docker (Практика 20 + 23)

```bash
# 1. Сгенерировать self-signed сертификат (один раз)
npm run docker:certs

# 2. Собрать и запустить
npm run docker:up
```

Открой: https://localhost (браузер предупредит о сертификате — это нормально для self-signed)

- REST API: https://localhost/api/...
- GraphQL:  https://localhost/graphql
- Swagger:  https://localhost/api-docs

---

## GraphQL API (Практика 22)

Endpoint: `POST /graphql` (требует JWT-токен в заголовке `Authorization: Bearer <token>`)

### Примеры запросов

```graphql
# Все товары
{ products { id name category price stock rating } }

# Один товар
{ product(id: "abc123") { name price } }

# Статистика
{ stats { totalProducts totalStock avgPrice categories } }

# По категории
{ productsByCategory(category: "Смартфоны") { name price } }

# Мутация: обновить рейтинг
mutation { updateRating(id: "abc123", rating: 4.9) { id name rating } }
```

### GraphQL Explorer в UI

После входа в приложение — вкладка **GraphQL** в верхней навигации.

---

## Структура проекта

```
fullstack-web/
├── src/
│   ├── main.jsx          # Точка входа Vite + ApolloProvider (П19, П22)
│   ├── App.jsx           # React SPA с GraphQL-вкладкой (П22)
│   └── api-client.js     # ES-модуль axios client (П19)
├── nginx/
│   ├── nginx.conf        # Reverse proxy + HTTPS (П23)
│   ├── generate-certs.sh # Генератор self-signed cert (П23)
│   └── certs/            # server.crt + server.key (git-ignored)
├── index.html            # Vite entry (П19)
├── vite.config.js        # Vite конфиг: proxy, code split, visualizer (П19)
├── Dockerfile            # Multi-stage build (П20)
├── docker-compose.yml    # backend + nginx (П20, П23)
├── server.js             # Express + JWT + RBAC + GraphQL (П22)
├── styles.scss           # SCSS стили
└── package.json          # Обновлённые зависимости
```

---

## Переменные окружения (опционально)

Создай `.env` в корне:

```env
PORT=3000
NODE_ENV=production
```

---

## Практика 21 — Nginx Load Balancer

### Архитектура

```
Клиент
  │
  ▼
Nginx (443 / HTTPS)
  │  upstream: digital_store_backends
  ├──► backend1:3000
  ├──► backend2:3000
  └──► backend3:3000
```

### Алгоритм балансировки

По умолчанию — **round-robin** (запросы распределяются по кругу).  
В `nginx.conf` закомментированы альтернативы:
- `least_conn` — к серверу с наименьшим числом активных соединений
- `ip_hash` — sticky sessions (клиент всегда попадает на один сервер)

### Failover (passive health check)

```nginx
server backend1:3000 max_fails=3 fail_timeout=30s;
```

Если сервер вернул 3 ошибки за 10 секунд — исключается из пула на 30 секунд.  
При запросе: `proxy_next_upstream error timeout http_500 http_502 http_503` — Nginx автоматически повторяет на следующем живом инстансе.

### Health check endpoint

```
GET /health
```
```json
{
  "status": "ok",
  "instance": 2,
  "uptime": 143,
  "timestamp": "2025-04-06T12:00:00.000Z"
}
```
Nginx использует его пассивно — если сервер не отвечает 200, он выбывает из пула.

### Запуск

```bash
npm run docker:certs   # один раз
npm run docker:up      # поднимает nginx + backend1 + backend2 + backend3
```

### Проверка балансировки

```bash
# Смотреть логи всех бэкендов — видно ротацию INSTANCE-1/2/3
docker-compose logs -f backend1 backend2 backend3

# Проверить health
curl -k https://localhost/health

# Проверить nginx-статус
curl -k https://localhost/nginx-health

# Симулировать падение одного сервера
docker-compose stop backend2
curl -k https://localhost/api/products   # отвечают 1 и 3
docker-compose start backend2            # backend2 возвращается
```
>>>>>>> feb44c1 (init)
