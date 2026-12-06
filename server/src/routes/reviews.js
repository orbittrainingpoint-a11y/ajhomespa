import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, initials, reviewer_name AS name, meta, body AS text, helpful_count AS helpful
       FROM reviews WHERE is_active = TRUE ORDER BY sort_order ASC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.post('/:id/helpful', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `UPDATE reviews SET helpful_count = helpful_count + 1
       WHERE id = $1 AND is_active = TRUE
       RETURNING id, helpful_count AS helpful`,
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Review not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

export default router;
