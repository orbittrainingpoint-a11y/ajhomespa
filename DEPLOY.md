# Deploying to the VPS (ajhomespa.ae)

Architecture: PostgreSQL + the Node API run in Docker Compose (internal network only,
API bound to `127.0.0.1:4000`). The React client is built to static files and served
directly by the host's Nginx, which also reverse-proxies `/api` and `/uploads` to the
API container and terminates HTTPS via Certbot.

## One-time VPS setup

```bash
ssh youruser@your-vps-ip

# Docker + Compose (skip if already installed)
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER && newgrp docker

# Nginx + Certbot
sudo apt update
sudo apt install -y nginx certbot python3-certbot-nginx
```

## 1. Clone the repo

```bash
sudo mkdir -p /var/www/ajhomespa
sudo chown $USER:$USER /var/www/ajhomespa
git clone https://github.com/orbittrainingpoint-a11y/ajhomespa.git /var/www/ajhomespa
cd /var/www/ajhomespa
```

## 2. Configure secrets

```bash
cp deploy/env.prod.example .env
nano .env   # set DOMAIN, POSTGRES_PASSWORD and JWT_SECRET to real random values
```

Generate strong random values if you want:
```bash
openssl rand -hex 32
```

## 3. Start the database + API

```bash
docker compose -f docker-compose.prod.yml up -d --build
docker compose -f docker-compose.prod.yml ps   # both "db" and "api" should be healthy/running
```

## 4. Create the schema and load seed data (first deploy only)

```bash
docker compose -f docker-compose.prod.yml exec api npm run db:migrate
docker compose -f docker-compose.prod.yml exec api npm run db:seed
curl http://127.0.0.1:4000/api/health   # -> {"status":"ok"}
```

`db:migrate` drops and recreates every table — only run it again if you intend to
reset the database. `db:seed` only inserts into empty tables, so it is safe to
re-run.

## 5. Build the client

```bash
cd client
cp .env.example .env
echo "VITE_API_URL=/api" > .env   # same-origin, Nginx proxies /api for us
npm ci
npm run build
cd ..
```

This produces `client/dist/`, which is exactly what the Nginx config below serves.

## 6. Configure Nginx + HTTPS

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/ajhomespa.ae
sudo ln -s /etc/nginx/sites-available/ajhomespa.ae /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

sudo certbot --nginx -d ajhomespa.ae -d www.ajhomespa.ae
```

Certbot edits the Nginx config in place to add the SSL server block and sets up
auto-renewal. Visit `https://ajhomespa.ae` to confirm the site loads over HTTPS.

## Redeploying after a code change

```bash
cd /var/www/ajhomespa
git pull

# API changed:
docker compose -f docker-compose.prod.yml up -d --build api

# Client changed:
cd client && npm run build && cd ..
```

Nothing else needs to restart — Nginx serves `client/dist/` directly and the API
container picks up code changes on rebuild.

## Useful commands

```bash
docker compose -f docker-compose.prod.yml logs -f api   # tail API logs
docker compose -f docker-compose.prod.yml restart api    # restart API only
docker compose -f docker-compose.prod.yml down           # stop everything (data persists in volumes)
```
