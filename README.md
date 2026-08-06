# OpKit

Мини-CRM с real-time обновлением задач


## Локальный запуск

### 1. База данных

```bash
cd backend
docker compose up -d
```

Поднимет PostgreSQL на `localhost:5433` (креды заданы в `docker-compose.yml` / `.env.example`).

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate deploy
npm run start:dev
```

API поднимется на `http://localhost:3000`, WebSocket — на том же порту.

### 3. Frontend

```bash
cd front-react
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`.


## Технологии

**Backend**
- NestJS 11 + TypeScript
- PostgreSQL + Prisma ORM
- JWT
- WebSocket

**Frontend**
- React 19 + TypeScript, Vite
- React Router
- axios
- socket.io-client

**Инфраструктура**
- Docker Compose для локального БД

## Структура проекта

```
.
├── backend/            
│   ├── src/
│   │   ├── auth/       
│   │   ├── tasks/      
│   │   └── app.module.ts
│   └── prisma/         
│   
│
└── frontend/          
|   └── src/
|       ├── pages/       
|       ├── components/  
|       └── services/    
└── docker-compose.yml
```

## API

- `POST /auth/register` — регистрация 
- `POST /auth/login` — вход, возвращает JWT
- `GET /tasks` — список задач текущего пользователя
- `GET /tasks/:id` — задача по id
- `POST /tasks` — создать задачу
- `PATCH /tasks/:id` — обновить задачу / сменить статус
- `DELETE /tasks/:id` — удалить задачу

Роуты `/tasks/*` защищены JWT-guard'ом (`Authorization: Bearer <token>`).

## Real-time

При смене статуса задачи backend рассылает всем подключённым клиентам событие `taskUpdated`:

```json
{ "id": "task-id", "status": "DONE", "timestamp": "2026-08-06T12:00:00.000Z" }
```