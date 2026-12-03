# Vexora

Studio website (Next.js) with a built-in admin area: analytics, contact-form enquiries and SMTP settings.

## Run locally (no Docker)

```bash
npm install
cp .env.example .env.local   # then fill in SESSION_SECRET (admin login: adminuser / adminuser)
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

2. Website: http://localhost:3000 — admin: http://localhost:3000/admin
3. Sign in with `adminuser` / `adminuser` (seeded once on the first deploy), then change the password in **Admin → Settings → Admin password**.

### Where is what stored?

| Data | Location |
| --- | --- |
| Enquiries, analytics, SMTP settings | PostgreSQL (`pgdata` volume). The SMTP password is AES-encrypted. |
| Admin username and password | PostgreSQL (`settings` table), password stored only as a salted scrypt hash. Seeded once; never overwritten by later deploys. |
| Cookie-signing secret | Auto-generated into the `secrets` volume. |

### Backup and restore

```bash
docker compose exec db pg_dump -U vexora vexora > backup.sql
docker compose exec -T db psql -U vexora vexora < backup.sql
```

`docker compose down` keeps your data. `docker compose down -v` **deletes it** — never run that on production.

When the site is served over HTTPS, set `COOKIE_SECURE=true` in `.env.local`.
