# Deploying to the VPS (ajhomespa.ae)

This is a shared, already-busy VPS (mail server, several other sites, a TURN
server, Minio, various Node/Python apps). Confirmed architecture, so the
notes below aren't guesses:

- Public HTTPS (`88.222.215.20:443`) is owned by **HAProxy**, which does raw
  TCP passthrough by SNI (`/etc/haproxy/haproxy.cfg`, `mode tcp`) — it does
  **not** terminate TLS for regular sites. Everything except
  `turn.assessexpert.com`'s SNI falls through to `websites_backend`, which
  forwards the still-encrypted connection to **Apache on `127.0.0.1:8443`**
  with the PROXY protocol, so Apache itself terminates TLS. This means
  `ajhomespa.ae` needs **no changes to haproxy.cfg at all** — it already
  falls into the default backend.
- The host web server is **Apache**, not Nginx, and already serves several
  other sites out of `/etc/apache2/sites-enabled/`. This project deploys into
  its own subfolder, `/var/www/html/ajhomespa`, and its own vhost, rather than
  touching anything already there.
- Every existing SSL vhost on this box is declared `<VirtualHost *:443>`
  (see `assessexpert-le-ssl.conf`) even though Apache only listens on
  `127.0.0.1:8443` — that's the working convention here, so
  `deploy/apache-ajhomespa.conf` (and what Certbot generates from it) follows
  it too.
- PostgreSQL + the Node API run in Docker Compose, API published to
  `127.0.0.1:4040` only. **4040, not 4000** — `assessexpert.conf` already
  reserves port 4000 by name for its own backend (confirmed via
  `grep -rhoE "(localhost|127\.0\.0\.1):[0-9]+" /etc/apache2/sites-enabled/*.conf`),
  even though nothing is listening on it right now. 4040 doesn't appear
  anywhere in that list or in `ss -tulpn`.

## 0. Re-check free ports if anything about the box has changed

```bash
sudo ss -tulpn | grep LISTEN
grep -rhoE "(localhost|127\.0\.0\.1):[0-9]+" /etc/apache2/sites-enabled/*.conf | sort -u
```

If port 4040 has since been taken by something else, pick a different one,
then change it in **both** places: `APP_PORT` in `.env` (step 2) and the two
`ProxyPass` lines in `deploy/apache-ajhomespa.conf` (step 5).

## 1. Clone the repo into its own subfolder

```bash
mkdir -p /var/www/html/ajhomespa
git clone https://github.com/orbittrainingpoint-a11y/ajhomespa.git /var/www/html/ajhomespa
cd /var/www/html/ajhomespa
```

## 2. Configure secrets

```bash
cp deploy/env.prod.example .env
nano .env   # set POSTGRES_PASSWORD and JWT_SECRET to real random values
```

Generate strong random values if you want:
```bash
openssl rand -hex 32
```

## 3. Start the database + API

```bash
docker compose -f docker-compose.prod.yml up -d --build
docker compose -f docker-compose.prod.yml ps   # both "db" and "api" should be running
```

## 4. Create the schema and load seed data (first deploy only)

```bash
docker compose -f docker-compose.prod.yml exec api npm run db:migrate
docker compose -f docker-compose.prod.yml exec api npm run db:seed
curl http://127.0.0.1:4040/api/health   # -> {"status":"ok"}
```

`db:migrate` drops and recreates every table — only run it again if you intend
to reset the database. `db:seed` only inserts into empty tables, so it is
safe to re-run.

## 5. Build the client

```bash
cd client
cp .env.example .env
echo "VITE_API_URL=/api" > .env   # same-origin, Apache proxies /api for us
npm ci
npm run build
cd ..
```

This produces `client/dist/`, which is exactly what the Apache vhost below
serves.

## 6. Configure the Apache vhost + HTTPS

```bash
cp deploy/apache-ajhomespa.conf /etc/apache2/sites-available/ajhomespa.ae.conf
a2enmod proxy proxy_http   # harmless if already enabled
a2ensite ajhomespa.ae.conf
apache2ctl configtest && systemctl reload apache2

certbot --apache -d ajhomespa.ae -d www.ajhomespa.ae --redirect
```

Certbot generates `ajhomespa.ae-le-ssl.conf` (a `*:443` vhost matching the
existing convention) from the file above, copies the `ProxyPass`/`Directory`
directives into it, and reduces the plain `:80` vhost to a redirect — the
same pattern already used for `assessexpert.com` on this box. No haproxy.cfg
changes needed; `ajhomespa.ae`'s SNI already falls into the default
passthrough backend. Visit `https://ajhomespa.ae` to confirm.

## Redeploying after a code change

```bash
cd /var/www/html/ajhomespa
git pull

# API changed:
docker compose -f docker-compose.prod.yml up -d --build api

# Client changed:
cd client && npm run build && cd ..
```

Nothing else needs to restart — Apache serves `client/dist/` directly and the
API container picks up code changes on rebuild.

## Useful commands

```bash
docker compose -f docker-compose.prod.yml logs -f api   # tail API logs
docker compose -f docker-compose.prod.yml restart api    # restart API only
docker compose -f docker-compose.prod.yml down           # stop everything (data persists in volumes)
```
