import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

router.get('/:pageKey', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT content FROM page_content WHERE page_key = $1', [req.params.pageKey]);
    res.json(rows[0]?.content || {});
  } catch (err) {
    next(err);
  }
});

export default router;
