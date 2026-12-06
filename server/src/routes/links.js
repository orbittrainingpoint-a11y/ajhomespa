import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      'SELECT phone, whatsapp, email, instagram, facebook, address FROM site_links WHERE id = 1'
    );
    res.json(rows[0] || {});
  } catch (err) {
    next(err);
  }
});

export default router;
