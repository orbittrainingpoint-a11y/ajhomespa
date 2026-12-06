import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { category } = req.query;
    const params = [];
    let where = 'WHERE is_active = TRUE';
    if (category) {
      params.push(category);
      where += ` AND category = $${params.length}`;
    }
    const { rows } = await pool.query(
      `SELECT id, slug, title, category, category_label AS "categoryLabel",
              price_from_aed AS "priceFrom", icon_key AS icon, image_url AS "imageUrl",
              short_desc AS "shortDesc", full_desc AS "fullDesc"
       FROM services ${where} ORDER BY sort_order ASC`,
      params
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, slug, title, category, category_label AS "categoryLabel",
              price_from_aed AS "priceFrom", icon_key AS icon, image_url AS "imageUrl",
              short_desc AS "shortDesc", full_desc AS "fullDesc"
       FROM services WHERE slug = $1 AND is_active = TRUE`,
      [req.params.slug]
    );
    if (!rows.length) return res.status(404).json({ error: 'Service not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

export default router;
