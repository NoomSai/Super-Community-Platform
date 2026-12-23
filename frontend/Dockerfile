# ---- stage 1: build ----
FROM node:24-alpine AS builder
RUN corepack enable
WORKDIR /app
# Dependencies first, so Docker reuses this layer when only our code changes
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm run build

# ---- stage 2: serve the built files with nginx ----
FROM nginx:1.31.2-alpine
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 6000
