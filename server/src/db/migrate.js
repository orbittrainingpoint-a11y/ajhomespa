import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { pool } from './pool.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const schemaPath = join(__dirname, '..', '..', '..', 'database', 'schema.sql');

async function migrate() {
  const sql = readFileSync(schemaPath, 'utf8');
  await pool.query(sql);
  console.log('Schema applied from', schemaPath);
  await pool.end();
}

migrate().catch((err) => {
  console.error('Migration failed:', err.message);
  process.exit(1);
});
