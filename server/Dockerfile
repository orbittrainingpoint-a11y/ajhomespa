# Build context must be the repo root (webapp/), since the app reads
# ../database/schema.sql and ../database/seed.sql using relative paths.
FROM node:20-alpine
WORKDIR /app

COPY server/package*.json ./server/
RUN npm --prefix server ci --omit=dev

COPY server ./server
COPY database ./database

WORKDIR /app/server
EXPOSE 4000
CMD ["node", "src/index.js"]
