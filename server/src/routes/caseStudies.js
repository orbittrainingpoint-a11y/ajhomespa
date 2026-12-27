import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

const LIST_SELECT = `
  SELECT id, slug, title, persona, area_name AS "areaName", service_name AS "serviceName",
         summary, cover_image_url AS "coverImageUrl"
  FROM case_studies WHERE is_active = TRUE ORDER BY sort_order ASC
`;

const DETAIL_SELECT = `
  SELECT id, slug, title, persona, area_name AS "areaName", service_name AS "serviceName",
         summary, challenge, approach, outcome, cover_image_url AS "coverImageUrl"
  FROM case_studies WHERE slug = $1 AND is_active = TRUE
`;

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(LIST_SELECT);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const { rows } = await pool.query(DETAIL_SELECT, [req.params.slug]);
    if (!rows.length) return res.status(404).json({ error: 'Case study not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

export default router;
