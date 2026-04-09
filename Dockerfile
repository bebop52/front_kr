# =============================================
# Dockerfile — Практика 20: Docker (multi-stage)
# Практика 23: production-образ для Nginx reverse proxy
# =============================================

# ── Stage 1: сборка фронтенда (Vite) ──────────────────────────────
FROM node:20-alpine AS frontend-builder
LABEL stage="frontend-builder"

WORKDIR /app

# Копируем только package.json — кэш слоя при неизменных зависимостях
COPY package*.json ./
RUN npm ci --prefer-offline

# Копируем исходники фронта
COPY index.html ./
COPY vite.config.js ./
COPY src/ ./src/
COPY styles.scss ./

# Практика 19: Vite production-сборка с tree-shaking и code-splitting
RUN npm run build

# ── Stage 2: production Node.js бэкенд ────────────────────────────
FROM node:20-alpine AS backend

WORKDIR /app

# Только prod-зависимости (без devDependencies)
COPY package*.json ./
RUN npm ci --only=production --prefer-offline

# Бэкенд
COPY server.js ./

# Статика фронтенда из предыдущего этапа
COPY --from=frontend-builder /app/dist ./public

# Порт бэкенда
EXPOSE 3000

# Healthcheck — Практика 23
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3000/api/products 2>/dev/null | grep -q '\[' || exit 1

CMD ["node", "server.js"]
