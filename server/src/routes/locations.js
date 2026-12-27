import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

const LIST_SELECT = `
  SELECT id, slug, area_name AS "areaName", eta_text AS "etaText", hero_tagline AS "heroTagline"
  FROM location_pages WHERE is_active = TRUE ORDER BY sort_order ASC
`;

const DETAIL_SELECT = `
  SELECT id, slug, area_name AS "areaName", eta_text AS "etaText", hero_tagline AS "heroTagline",
         intro, landmarks, local_life AS "localLife", access_notes AS "accessNotes",
         popular_service_slugs AS "popularServiceSlugs", meta_title AS "metaTitle",
         meta_description AS "metaDescription"
  FROM location_pages WHERE slug = $1 AND is_active = TRUE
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
    if (!rows.length) return res.status(404).json({ error: 'Location not found' });

    const { rows: faqs } = await pool.query(
      `SELECT id, question, answer FROM location_faqs WHERE location_id = $1 ORDER BY sort_order ASC`,
      [rows[0].id]
    );
    res.json({ ...rows[0], faqs });
  } catch (err) {
    next(err);
  }
});

export default router;
