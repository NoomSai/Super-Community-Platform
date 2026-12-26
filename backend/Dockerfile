# ---- stage 1: build one Go binary ----
FROM golang:1.27-alpine AS builder
WORKDIR /src
# Dependencies first, so Docker reuses this layer when only our code changes
COPY go.mod go.sum ./
RUN go mod download
COPY . .
ARG VERSION=dev
RUN CGO_ENABLED=0 go build -ldflags "-s -w -X main.version=${VERSION}" -o /out/server ./cmd/server

# ---- stage 2: a small image with only the binary (migrations and seed data are inside it) ----
FROM alpine:3.23
RUN adduser -D -H app
WORKDIR /app
COPY --from=builder /out/server ./server
USER app
ENV GIN_MODE=release PORT=3000
EXPOSE 3000
CMD ["./server"]
