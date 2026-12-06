import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { pool } from './pool.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const seedPath = join(__dirname, '..', '..', '..', 'database', 'seed.sql');

async function seed() {
  const sql = readFileSync(seedPath, 'utf8');
  await pool.query(sql);
  console.log('Seed data loaded from', seedPath);
  await pool.end();
}

seed().catch((err) => {
  console.error('Seeding failed:', err.message);
  process.exit(1);
});
