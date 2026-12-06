# Deploying to the VPS (ajhomespa.ae)

This VPS already runs Apache and serves another site/app out of `/var/www/html`,
so this project deploys into its own subfolder (`/var/www/html/ajhomespa`) and
its own Apache vhost, rather than touching anything already there.

Architecture: PostgreSQL + the Node API run in Docker Compose (internal network
only, API published to `127.0.0.1` on a port you confirm is free below). The
React client is built to static files and served directly by the host's
Apache, which also reverse-proxies `/api` and `/uploads` to the API container
for the `ajhomespa.ae` vhost specifically — the existing site/vhost is
untouched.

## 0. Check which ports are actually free

```bash
sudo ss -tulpn | grep LISTEN
```

- Port 80/443 being used by Apache already is expected and fine — Apache will
  serve the new `ajhomespa.ae` vhost on the same ports via name-based virtual
  hosting, alongside whatever else it already serves.
- What matters is **port 4000** (or whichever port you pick for the API
  container, bound to `127.0.0.1` only). If something else on the box is
  already listening on 4000, pick a free port instead (e.g. `4001`) and use
  that for `APP_PORT` in step 2 and in the Apache vhost's `ProxyPass` lines
  in step 6.

## One-time VPS setup

```bash
# Docker + Compose (skip if already installed)
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER && newgrp docker

# Apache proxy module + Certbot (skip whatever's already installed)
sudo a2enmod proxy proxy_http
sudo apt install -y certbot python3-certbot-apache
```

## 1. Clone the repo into its own subfolder

```bash
sudo mkdir -p /var/www/html/ajhomespa
sudo chown $USER:$USER /var/www/html/ajhomespa
git clone https://github.com/orbittrainingpoint-a11y/ajhomespa.git /var/www/html/ajhomespa
cd /var/www/html/ajhomespa
```

## 2. Configure secrets

```bash
cp deploy/env.prod.example .env
nano .env   # set POSTGRES_PASSWORD and JWT_SECRET to real random values;
            # set APP_PORT if 4000 was already taken in step 0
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
curl http://127.0.0.1:${APP_PORT:-4000}/api/health   # -> {"status":"ok"}
```

`db:migrate` drops and recreates every table — only run it again if you intend to
reset the database. `db:seed` only inserts into empty tables, so it is safe to
re-run.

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
sudo cp deploy/apache-ajhomespa.conf /etc/apache2/sites-available/ajhomespa.ae.conf
# If you used a non-default APP_PORT in step 2, edit the two ProxyPass lines
# in that file to match before enabling the site:
sudo nano /etc/apache2/sites-available/ajhomespa.ae.conf

sudo a2ensite ajhomespa.ae.conf
sudo apache2ctl configtest && sudo systemctl reload apache2

sudo certbot --apache -d ajhomespa.ae -d www.ajhomespa.ae
```

Certbot edits the vhost in place to add the SSL block and sets up
auto-renewal. Visit `https://ajhomespa.ae` to confirm the site loads over
HTTPS, independently of whatever else this VPS already serves.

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
