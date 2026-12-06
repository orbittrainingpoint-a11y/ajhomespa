import { Router } from 'express';
import { unlink } from 'fs/promises';
import { join } from 'path';
import { pool } from '../db/pool.js';
import { requireAdmin } from '../middleware/auth.js';
import { upload, UPLOADS_DIR } from '../middleware/upload.js';

const router = Router();
const CATEGORIES = ['relaxation', 'therapeutic', 'specialty'];

router.use(requireAdmin);

function slugify(text) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// ---------------------------------------------------------------- content --
router.put('/content/:pageKey', async (req, res, next) => {
  try {
    const { pageKey } = req.params;
    const { content } = req.body;
    if (!content || typeof content !== 'object' || Array.isArray(content)) {
      return res.status(400).json({ error: 'A content object is required' });
    }
    const { rows } = await pool.query(
      `INSERT INTO page_content (page_key, content, updated_at) VALUES ($1, $2, now())
       ON CONFLICT (page_key) DO UPDATE SET content = $2, updated_at = now()
       RETURNING page_key, content, updated_at AS "updatedAt"`,
      [pageKey, content]
    );
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// ------------------------------------------------------------------ links --
router.put('/links', async (req, res, next) => {
  try {
    const { phone, whatsapp, email, instagram, facebook, address } = req.body;
    if (!phone || !whatsapp || !email) {
      return res.status(400).json({ error: 'Phone, WhatsApp number and email are required' });
    }
    const { rows } = await pool.query(
      `UPDATE site_links SET phone = $1, whatsapp = $2, email = $3, instagram = $4, facebook = $5, address = $6, updated_at = now()
       WHERE id = 1
       RETURNING phone, whatsapp, email, instagram, facebook, address, updated_at AS "updatedAt"`,
      [phone, whatsapp, email, instagram || '', facebook || '', address || '']
    );
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// -------------------------------------------------------------- services --
router.get('/services', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, slug, title, category, category_label AS "categoryLabel",
              price_from_aed AS "priceFrom", icon_key AS icon, image_url AS "imageUrl",
              short_desc AS "shortDesc", full_desc AS "fullDesc", sort_order AS "sortOrder", is_active AS "isActive"
       FROM services ORDER BY sort_order ASC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.post('/services', async (req, res, next) => {
  try {
    const { title, category, categoryLabel, priceFrom, icon, imageUrl, shortDesc, fullDesc, sortOrder, isActive } = req.body;
    if (!title || !CATEGORIES.includes(category) || !categoryLabel || !priceFrom || !icon || !imageUrl || !shortDesc || !fullDesc) {
      return res.status(400).json({ error: 'title, category, categoryLabel, priceFrom, icon, imageUrl, shortDesc and fullDesc are required' });
    }
    const slug = slugify(title);
    const { rows } = await pool.query(
      `INSERT INTO services (slug, title, category, category_label, price_from_aed, icon_key, image_url, short_desc, full_desc, sort_order, is_active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING id, slug, title, category, category_label AS "categoryLabel", price_from_aed AS "priceFrom",
                 icon_key AS icon, image_url AS "imageUrl", short_desc AS "shortDesc", full_desc AS "fullDesc",
                 sort_order AS "sortOrder", is_active AS "isActive"`,
      [slug, title, category, categoryLabel, Number(priceFrom), icon, imageUrl, shortDesc, fullDesc, Number(sortOrder) || 0, isActive !== false]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'A service with that name already exists' });
    next(err);
  }
});

router.put('/services/:id', async (req, res, next) => {
  try {
    const { title, category, categoryLabel, priceFrom, icon, imageUrl, shortDesc, fullDesc, sortOrder, isActive } = req.body;
    if (!title || !CATEGORIES.includes(category) || !categoryLabel || !priceFrom || !icon || !imageUrl || !shortDesc || !fullDesc) {
      return res.status(400).json({ error: 'title, category, categoryLabel, priceFrom, icon, imageUrl, shortDesc and fullDesc are required' });
    }
    const { rows } = await pool.query(
      `UPDATE services SET title = $1, category = $2, category_label = $3, price_from_aed = $4, icon_key = $5,
              image_url = $6, short_desc = $7, full_desc = $8, sort_order = $9, is_active = $10
       WHERE id = $11
       RETURNING id, slug, title, category, category_label AS "categoryLabel", price_from_aed AS "priceFrom",
                 icon_key AS icon, image_url AS "imageUrl", short_desc AS "shortDesc", full_desc AS "fullDesc",
                 sort_order AS "sortOrder", is_active AS "isActive"`,
      [title, category, categoryLabel, Number(priceFrom), icon, imageUrl, shortDesc, fullDesc, Number(sortOrder) || 0, isActive !== false, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Service not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete('/services/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM services WHERE id = $1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Service not found' });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

// -------------------------------------------------------------- bookings --
router.get('/bookings', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, service_name AS "serviceName", duration_minutes AS "durationMinutes",
              therapist_preference AS "therapistPreference", dubai_area AS "dubaiArea",
              preferred_time AS "preferredTime", promo_applied AS "promoApplied",
              price_aed AS "priceAed", status, created_at AS "createdAt"
       FROM bookings ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.patch('/bookings/:id', async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['new', 'confirmed', 'completed', 'cancelled'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const { rows } = await pool.query(
      `UPDATE bookings SET status = $1 WHERE id = $2 RETURNING id, status`,
      [status, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Booking not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// ------------------------------------------------------- contact requests --
router.get('/contact-requests', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, full_name AS "fullName", phone, dubai_area AS "dubaiArea",
              service_name AS "serviceName", notes, status, created_at AS "createdAt"
       FROM contact_requests ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.patch('/contact-requests/:id', async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['new', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const { rows } = await pool.query(
      `UPDATE contact_requests SET status = $1 WHERE id = $2 RETURNING id, status`,
      [status, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Contact request not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// -------------------------------------------------------------- media library --
router.get('/media', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, filename, url, original_name AS "originalName", mime_type AS "mimeType",
              size_bytes AS "sizeBytes", created_at AS "createdAt"
       FROM media ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.post('/media', (req, res, next) => {
  upload.single('file')(req, res, async (err) => {
    if (err) return res.status(400).json({ error: err.message || 'Upload failed' });
    if (!req.file) return res.status(400).json({ error: 'No file received' });
    try {
      const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
      const { rows } = await pool.query(
        `INSERT INTO media (filename, url, original_name, mime_type, size_bytes)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, filename, url, original_name AS "originalName", mime_type AS "mimeType",
                   size_bytes AS "sizeBytes", created_at AS "createdAt"`,
        [req.file.filename, url, req.file.originalname, req.file.mimetype, req.file.size]
      );
      res.status(201).json(rows[0]);
    } catch (dbErr) {
      next(dbErr);
    }
  });
});

router.delete('/media/:id', async (req, res, next) => {
  try {
    const { rows } = await pool.query('DELETE FROM media WHERE id = $1 RETURNING filename', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Media not found' });
    await unlink(join(UPLOADS_DIR, rows[0].filename)).catch(() => {});
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

// -------------------------------------------------------------- site images --
router.put('/images/:slotKey', async (req, res, next) => {
  try {
    const { imageUrl } = req.body;
    if (!imageUrl) return res.status(400).json({ error: 'imageUrl is required' });
    const { rows } = await pool.query(
      `INSERT INTO site_images (slot_key, image_url, updated_at) VALUES ($1, $2, now())
       ON CONFLICT (slot_key) DO UPDATE SET image_url = $2, updated_at = now()
       RETURNING slot_key AS "slotKey", image_url AS "imageUrl", updated_at AS "updatedAt"`,
      [req.params.slotKey, imageUrl]
    );
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// -------------------------------------------------------------------- blog --
router.get('/blog', async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT id, slug, title, excerpt, content, cover_image_url AS "coverImageUrl",
              author_name AS "authorName", is_published AS "isPublished",
              published_at AS "publishedAt", updated_at AS "updatedAt"
       FROM blog_posts ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.post('/blog', async (req, res, next) => {
  try {
    const { title, excerpt, content, coverImageUrl, authorName, isPublished, publishedAt } = req.body;
    if (!title || !excerpt || !content || !coverImageUrl) {
      return res.status(400).json({ error: 'title, excerpt, content and coverImageUrl are required' });
    }
    const slug = slugify(title);
    const { rows } = await pool.query(
      `INSERT INTO blog_posts (slug, title, excerpt, content, cover_image_url, author_name, is_published, published_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, COALESCE($8, now()))
       RETURNING id, slug, title, excerpt, content, cover_image_url AS "coverImageUrl",
                 author_name AS "authorName", is_published AS "isPublished", published_at AS "publishedAt"`,
      [slug, title, excerpt, content, coverImageUrl, authorName || 'AJ Home Spa Services', isPublished !== false, publishedAt || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'A post with that title already exists' });
    next(err);
  }
});

router.put('/blog/:id', async (req, res, next) => {
  try {
    const { title, excerpt, content, coverImageUrl, authorName, isPublished, publishedAt } = req.body;
    if (!title || !excerpt || !content || !coverImageUrl) {
      return res.status(400).json({ error: 'title, excerpt, content and coverImageUrl are required' });
    }
    const { rows } = await pool.query(
      `UPDATE blog_posts SET title = $1, excerpt = $2, content = $3, cover_image_url = $4,
              author_name = $5, is_published = $6, published_at = COALESCE($7, published_at), updated_at = now()
       WHERE id = $8
       RETURNING id, slug, title, excerpt, content, cover_image_url AS "coverImageUrl",
                 author_name AS "authorName", is_published AS "isPublished", published_at AS "publishedAt"`,
      [title, excerpt, content, coverImageUrl, authorName || 'AJ Home Spa Services', isPublished !== false, publishedAt || null, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Post not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete('/blog/:id', async (req, res, next) => {
  try {
    const { rowCount } = await pool.query('DELETE FROM blog_posts WHERE id = $1', [req.params.id]);
    if (!rowCount) return res.status(404).json({ error: 'Post not found' });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
