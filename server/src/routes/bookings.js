import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();
const ALLOWED_DURATIONS = [30, 60, 90, 120];

router.post('/', async (req, res, next) => {
  try {
    const { serviceName, durationMinutes, therapistPreference, dubaiArea, preferredTime, promoApplied, priceAed } = req.body;

    if (!serviceName || !therapistPreference || !dubaiArea || !preferredTime) {
      return res.status(400).json({ error: 'Missing required booking fields' });
    }
    if (!ALLOWED_DURATIONS.includes(Number(durationMinutes))) {
      return res.status(400).json({ error: 'Invalid duration' });
    }

    const { rows } = await pool.query(
      `INSERT INTO bookings (service_name, duration_minutes, therapist_preference, dubai_area, preferred_time, promo_applied, price_aed)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, status, created_at AS "createdAt"`,
      [serviceName, Number(durationMinutes), therapistPreference, dubaiArea, preferredTime, Boolean(promoApplied), priceAed ? Number(priceAed) : null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

export default router;
