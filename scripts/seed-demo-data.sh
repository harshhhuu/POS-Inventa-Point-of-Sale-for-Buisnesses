#!/usr/bin/env bash
set -euo pipefail

# Seeds ~30 sample demo records into the Inventa POS MySQL database.
# By default, Inventa POS starts with no sample business data.
# Run this script to populate sample stores, branches, products, customers,
# orders, and role-based demo accounts for exploring the application.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"
BACKEND_DIR="$REPO_ROOT/POS---System-main"

export DB_USERNAME="${DB_USERNAME:-root}"
export DB_PASSWORD="${DB_PASSWORD:-root}"

echo "Seeding Inventa POS sample demo data (~30 records)..."
cd "$BACKEND_DIR"
./mvnw spring-boot:run -Dspring-boot.run.arguments="--app.seed-demo=true"
