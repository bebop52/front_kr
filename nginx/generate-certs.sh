#!/bin/sh
# =============================================
# nginx/generate-certs.sh
# Практика 23: генерация self-signed HTTPS сертификата
# Запускать один раз перед docker-compose up
# =============================================

set -e

CERT_DIR="$(dirname "$0")/certs"
mkdir -p "$CERT_DIR"

echo "Генерация self-signed сертификата для localhost..."

openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout "$CERT_DIR/server.key" \
  -out "$CERT_DIR/server.crt" \
  -subj "/C=RU/ST=Moscow/L=Moscow/O=DigitalStore/OU=Dev/CN=localhost" \
  -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"

echo "Сертификат создан: $CERT_DIR/server.crt"
echo "Приватный ключ:    $CERT_DIR/server.key"
echo ""
echo "Теперь запускай: docker-compose up --build"
