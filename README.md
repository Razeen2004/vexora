# Vexora

Studio website (Next.js) with a built-in admin area: analytics, contact-form enquiries and SMTP settings.

## Run locally (no Docker)

```bash
npm install
cp .env.example .env.local   # then fill in ADMIN_PASSWORD and SESSION_SECRET
npm run dev
```

Without `DATABASE_URL` the app stores data in local JSON files in `data/` (git-ignored).

## Run with Docker (recommended for production)

The compose file starts the website and a PostgreSQL database. All important data
(enquiries, SMTP settings, analytics) lives in the `pgdata` Docker volume, so it survives restarts and rebuilds.

1. Start (one command, nothing to configure):

   ```bash
   docker compose up -d --build
   ```

2. Get the auto-generated admin password: `docker compose logs web` (or `docker compose exec web cat /secrets/admin_password`).
   To choose your own, put `ADMIN_USERNAME` / `ADMIN_PASSWORD` in a `.env` file next to `docker-compose.yml`.
3. Website: http://localhost:3000 — admin: http://localhost:3000/admin

### Where is what stored?

| Data | Location |
| --- | --- |
| Enquiries, analytics, SMTP settings | PostgreSQL (`pgdata` volume). The SMTP password is AES-encrypted. |
| Admin username and password | `.env` or auto-generated into the `secrets` volume, never in the database or git. |

### Backup and restore

```bash
docker compose exec db pg_dump -U vexora vexora > backup.sql
docker compose exec -T db psql -U vexora vexora < backup.sql
```

`docker compose down` keeps your data. `docker compose down -v` **deletes it** — never run that on production.

When the site is served over HTTPS, set `COOKIE_SECURE=true` in `.env.local`.
