#!/bin/sh
# Creates the signing secret on first start and keeps it in the /secrets volume.
# (The admin login is seeded into the database by the app itself, once.)
set -e
S=/secrets

if [ -z "$SESSION_SECRET" ]; then
  [ -f $S/session_secret ] || head -c 48 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | head -c 64 > $S/session_secret
  SESSION_SECRET=$(cat $S/session_secret); export SESSION_SECRET
fi

exec "$@"
