# Vexora

Lightweight Next.js studio website. Public pages are prerendered; the contact API sends email via SMTP. No dashboard, authentication, database or enquiry storage.

## Local setup

Run `npm ci`, copy `.env.example` to `.env.local`, and fill in SMTP credentials. Use `npm run dev` for development or `npm run build` followed by `npm start` for production.

SMTP variables are server-only. Never prefix them with `NEXT_PUBLIC_`. Port 465 uses `SMTP_SECURE=true`; port 587 uses `SMTP_SECURE=false` with STARTTLS. Gmail requires an app password. `SMTP_TO` defaults to `SMTP_USER`.

## Docker / Easypanel

Copy `.env.example` to `.env` for Compose and fill in credentials, or configure these SMTP variables in the hosting platform. Direct Dockerfile deployments need the variables on the running container.

```sh
docker compose up -d --build --remove-orphans
# Local Docker, exposing port 3100:
docker compose -f docker-compose.yml -f docker-compose.local.yml up -d --build --remove-orphans
```

Point the reverse proxy/domain at service `web`, port `3000`. The 256 MB RAM and 0.5 CPU caps are limits, not measured usage.

## Migrating the old dashboard

Before replacing the old deployment, save any needed enquiries and copy SMTP configuration into the new environment. Old encrypted SMTP settings are not migrated automatically. Enquiries are now delivered only by email; failures show a retry error.

For the same Compose project, `--remove-orphans` removes the old database container but preserves its named volumes. Do not delete those volumes or run `down -v` if historical enquiries are needed. If Easypanel manages the database separately, stop that old service after verifying the new deployment to reclaim RAM.

## Portfolio videos

Projects live in `lib/projects.ts`. Add `youtube: "VIDEO_ID"` after uploading each video to YouTube with embedding enabled. A thumbnail loads first; the player loads only on click. Until links are available, local playback remains available with lightweight image previews.

Once YouTube playback is verified, unused MP4 files can be removed from `public/work` to reduce deployment size. Prefer building away from the shared production server to avoid temporary build resource spikes.
