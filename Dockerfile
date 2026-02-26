# ============================================================
# Stage 1: BUILD — Compila TypeScript a JavaScript
# ============================================================
FROM node:20-alpine AS build

WORKDIR /app

# Copiar solo los archivos de dependencias primero (cache de capas Docker)
COPY package.json package-lock.json* ./

RUN npm ci

# Copiar esquema Prisma y generar el cliente
COPY prisma ./prisma
RUN npx prisma generate

# Copiar el código fuente y compilar
COPY tsconfig.json nest-cli.json ./
COPY src ./src

RUN npm run build

# ============================================================
# Stage 2: RUNNER — Imagen mínima de producción
# ============================================================
FROM node:20-alpine AS runner

WORKDIR /app

# Crear usuario no-root por seguridad
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Copiar solo lo necesario del stage de build
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./
COPY --from=build /app/prisma ./prisma

# Cambiar a usuario no-root
USER appuser

EXPOSE 3000

CMD ["node", "dist/main.js"]
