import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

// Returns the full pricing menu, each package with its duration -> price map,
// e.g. { id, slug, name, note, prices: { "30": 220, "60": 350, "90": 499, "120": 620 } }
router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT p.id, p.slug, p.name, p.note, pp.duration_minutes, pp.price_aed
       FROM packages p
       JOIN package_prices pp ON pp.package_id = p.id
       WHERE p.is_active = TRUE
       ORDER BY p.sort_order ASC, pp.duration_minutes ASC`
    );

    const byId = new Map();
    for (const row of rows) {
      if (!byId.has(row.id)) {
        byId.set(row.id, { id: row.id, slug: row.slug, name: row.name, note: row.note, prices: {} });
      }
      byId.get(row.id).prices[row.duration_minutes] = row.price_aed;
    }
    res.json([...byId.values()]);
  } catch (err) {
    next(err);
  }
});

export default router;
