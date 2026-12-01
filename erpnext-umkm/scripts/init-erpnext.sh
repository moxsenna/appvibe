#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${PROJECT_ROOT}"

REBUILD=false
RESET_DATA=false
SKIP_SEED=false

for arg in "$@"; do
  case "${arg}" in
    --rebuild) REBUILD=true ;;
    --reset) RESET_DATA=true ;;
    --skip-seed) SKIP_SEED=true ;;
    -h|--help)
      echo "Usage: $0 [--rebuild] [--reset] [--skip-seed]"
      exit 0
      ;;
    *)
      echo "Unknown option: ${arg}" >&2
      exit 1
      ;;
  esac
done

echo "=== PT SuryaBeku Rekayasa Nusantara - ERPNext v15 Init ==="

if ! docker info >/dev/null 2>&1; then
  echo "Error: Docker daemon is not running." >&2
  exit 1
fi

if [ ! -f ".env" ]; then
  echo "[1/6] Creating .env from .env.example..."
  cp .env.example .env
fi

set -a
# shellcheck disable=SC1091
source .env
set +a

SITE_NAME="${SITE_NAME:-suryabeku.localhost}"
ERPNEXT_HTTP_PORT="${ERPNEXT_HTTP_PORT:-8080}"
ADMIN_PASSWORD="${ADMIN_PASSWORD:-admin}"

if [ "${SKIP_SEED}" = true ]; then
  export AUTO_SEED=false
fi

if [ "${RESET_DATA}" = true ]; then
  echo "[2/6] Resetting existing containers and volumes..."
  docker compose down -v --remove-orphans
else
  echo "[2/6] Keeping existing volumes (pass --reset for a clean wipe)..."
fi

echo "[3/6] Building custom ERPNext v15 image (erpnext + hrms + suryabeku_erp)..."
if [ "${REBUILD}" = true ]; then
  docker compose build --no-cache
else
  docker compose build
fi

echo "[4/6] Starting containers..."
docker compose up -d

echo "[5/6] Waiting for site initialization (${SITE_NAME})..."
CREATE_EXIT="$(docker wait suryabeku-erp-create-site)"
if [ "${CREATE_EXIT}" != "0" ]; then
  echo "Site initialization failed (exit ${CREATE_EXIT}). Recent logs:" >&2
  docker logs --tail 100 suryabeku-erp-create-site >&2
  exit "${CREATE_EXIT}"
fi

echo "[6/6] Verifying ERPNext v15 stack..."
docker compose exec -T backend bench --site "${SITE_NAME}" list-apps

if [ "${SKIP_SEED}" = false ]; then
  HAS_SEED="$(docker compose exec -T backend /home/frappe/frappe-bench/env/bin/python -c "import importlib.util; print('1' if importlib.util.find_spec('suryabeku_erp.seed.run_seed') else '0')")"
  if [ "${HAS_SEED}" = "1" ]; then
    echo "Verifying idempotent seed execution..."
    docker compose exec -T backend bench --site "${SITE_NAME}" execute suryabeku_erp.seed.run_seed.run_all_seeds
  fi
fi

PING_URL="http://localhost:${ERPNEXT_HTTP_PORT}/api/method/ping"
PONG=false
for _ in $(seq 1 24); do
  if curl -fsS "${PING_URL}" | grep -q "pong"; then
    PONG=true
    break
  fi
  sleep 3
done

if [ "${PONG}" = true ]; then
  echo "HTTP healthcheck OK: ${PING_URL} -> pong"
else
  echo "Warning: Frontend not yet responding at ${PING_URL}. Inspect 'docker compose logs -f frontend backend'." >&2
fi

echo ""
echo "=== SuryaBeku ERPNext v15 Ready ==="
echo "URL       : http://localhost:${ERPNEXT_HTTP_PORT} (or http://${SITE_NAME}:${ERPNEXT_HTTP_PORT})"
echo "Site      : ${SITE_NAME}"
echo "Username  : Administrator"
echo "Password  : ${ADMIN_PASSWORD}"
echo "Stop cmd  : docker compose down"
