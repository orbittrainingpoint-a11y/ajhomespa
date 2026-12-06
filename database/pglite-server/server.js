import { PGlite } from '@electric-sql/pglite';
import { PGLiteSocketServer } from '@electric-sql/pglite-socket';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// A local, zero-install Postgres-compatible server for development:
// no Docker, no system Postgres install — just a WASM Postgres (PGlite)
// speaking the real wire protocol, so the existing `pg`-based server code
// works against it unchanged.

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, 'data');
const port = Number(process.env.PGLITE_PORT) || 5432;
const host = process.env.PGLITE_HOST || '127.0.0.1';

const db = await PGlite.create({ dataDir });
const server = new PGLiteSocketServer({ db, port, host, maxConnections: 10 });

await server.start();
console.log(`PGlite (embedded Postgres) listening on ${host}:${port}`);
console.log(`Data persisted at ${dataDir}`);

process.on('SIGINT', async () => {
  await server.stop();
  await db.close();
  process.exit(0);
});
