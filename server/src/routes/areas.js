import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, name, eta_text AS eta FROM areas WHERE is_active = TRUE ORDER BY sort_order ASC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

export default router;
