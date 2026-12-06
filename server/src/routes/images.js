import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT slot_key, image_url FROM site_images');
    const map = {};
    for (const row of rows) map[row.slot_key] = row.image_url;
    res.json(map);
  } catch (err) {
    next(err);
  }
});

export default router;
