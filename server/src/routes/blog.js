import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, slug, title, excerpt, cover_image_url AS "coverImageUrl", author_name AS "authorName",
              published_at AS "publishedAt"
       FROM blog_posts WHERE is_published = TRUE ORDER BY published_at DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, slug, title, excerpt, content, cover_image_url AS "coverImageUrl", author_name AS "authorName",
              published_at AS "publishedAt", updated_at AS "updatedAt"
       FROM blog_posts WHERE slug = $1 AND is_published = TRUE`,
      [req.params.slug]
    );
    if (!rows.length) return res.status(404).json({ error: 'Post not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

export default router;
