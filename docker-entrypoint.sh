#!/bin/sh
# Creates any missing secrets on first start and keeps them in the /secrets volume.
set -e
S=/secrets

gen() { head -c 48 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | head -c "$1"; }

if [ -z "$SESSION_SECRET" ]; then
  [ -f $S/session_secret ] || gen 64 > $S/session_secret
  SESSION_SECRET=$(cat $S/session_secret); export SESSION_SECRET
fi

if [ -z "$ADMIN_PASSWORD" ]; then
  if [ ! -f $S/admin_password ]; then
    gen 20 > $S/admin_password
    echo "=============================================="
    echo " First start: admin login created"
    echo "   user:     ${ADMIN_USERNAME:-admin}"
    echo "   password: $(cat $S/admin_password)"
    echo " (stored in the 'secrets' volume; show again with:"
    echo "  docker compose exec web cat /secrets/admin_password)"
    echo "=============================================="
  fi
  ADMIN_PASSWORD=$(cat $S/admin_password); export ADMIN_PASSWORD
fi

exec "$@"
