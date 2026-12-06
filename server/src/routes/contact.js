import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const { fullName, phone, dubaiArea, serviceName, notes } = req.body;

    if (!fullName || !phone || !dubaiArea || !serviceName) {
      return res.status(400).json({ error: 'Missing required contact fields' });
    }

    const { rows } = await pool.query(
      `INSERT INTO contact_requests (full_name, phone, dubai_area, service_name, notes)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, status, created_at AS "createdAt"`,
      [fullName, phone, dubaiArea, serviceName, notes || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

export default router;
