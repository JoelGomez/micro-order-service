# Orders Microservice

Microservicio de órdenes construido con **NestJS**
comunicación entre servicios mediante **NATS**
persistencia con **PostgreSQL** a través de **Prisma ORM**.

---

## Tecnologías

| Categoría         | Tecnología                                |
| ----------------- | ----------------------------------------- |
| **Runtime**       | Node.js 20 / TypeScript (strict mode)     |
| **Framework**     | NestJS 10                                 |
| **ORM**           | Prisma 6                                  |
| **Base de datos** | PostgreSQL 15                             |
| **Mensajería**    | NATS                                      |
| **Validación**    | class-validator / class-transformer / Joi |
| **Contenedores**  | Docker / Docker Compose                   |

---

## Estructura del proyecto

```
src/
├── config/
├── prisma/
├── transports/
└── orders/
    ├── domain/
    ├── application/
    └── infrastructure/
        ├── controllers/
        ├── repositories/
        ├── mappers/
        └── filters/
```

---

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
PORT=3000

# PostgreSQL (Prisma)
DATABASE_URL=postgresql://usuario:contraseña@localhost:5432/orders_db?schema=public

# NATS
NATS_SERVERS=nats://localhost:4222
```

---

## Levantar el proyecto

### Opción 1 — Docker Compose (recomendado)

Levanta PostgreSQL, NATS y el microservicio con un solo comando:

```bash
docker compose up --build
```

El servicio estará disponible en `http://localhost:3000`.

### Opción 2 — Desarrollo local

**Prerrequisitos:** Node.js 20+, PostgreSQL corriendo, NATS Server corriendo.

```bash
# 1. Instalar dependencias
npm install

# 2. Generar el cliente de Prisma
npx prisma generate

# 3. Crear/sincronizar las tablas en la base de datos
npx prisma db push

# 4. Iniciar en modo desarrollo (hot-reload)
npm run start:dev
```

---

## Endpoints HTTP (REST)

### Crear una orden

```
POST /orders
Content-Type: application/json

{
  "totalAmount": 250.75,
  "totalItems": 5
}
```

### Listar todas las órdenes

```
GET /orders
```

### Buscar una orden por ID

```
GET /orders/:id
```

### Actualizar el estado de una orden

```
PATCH /orders/:id/status
Content-Type: application/json

{
  "status": "PAID"
}
```

> **Valores válidos de status:** `PENDING`, `PAID`, `CANCELLED`

---

## Eventos NATS

| Evento          | Trigger                    | Payload                       |
| --------------- | -------------------------- | ----------------------------- |
| `order.created` | Al crear una orden         | Orden completa                |
| `order.paid`    | Al cambiar status a `PAID` | `{ orderId, status, paidAt }` |

### Message Patterns (request-reply)

| Pattern              | Descripción              |
| -------------------- | ------------------------ |
| `order.create`       | Crear una orden          |
| `order.findAll`      | Listar todas las órdenes |
| `order.findById`     | Buscar por UUID          |
| `order.updateStatus` | Actualizar estado        |

---

## Scripts disponibles

| Script               | Descripción                        |
| -------------------- | ---------------------------------- |
| `npm run build`      | Compilar TypeScript a JavaScript   |
| `npm run start`      | Iniciar en modo producción         |
| `npm run start:dev`  | Iniciar en modo desarrollo (watch) |
| `npm run start:prod` | Ejecutar el build de producción    |

---

## Docker

### Dockerfile

Multi-stage build optimizado con `node:20-alpine`:

- **Stage 1 (build):** Instala dependencias, genera Prisma Client, compila TS.
- **Stage 2 (runner):** Copia solo `dist/`, `node_modules/` y `prisma/`. Ejecuta con usuario no-root.

### docker-compose.yml

| Servicio         | Imagen               | Puerto     |
| ---------------- | -------------------- | ---------- |
| `orders-db`      | `postgres:15-alpine` | 5432       |
| `nats-server`    | `nats:latest`        | 4222, 8222 |
| `orders-service` | Build local          | 3000       |

---
