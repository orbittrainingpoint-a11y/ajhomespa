import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

import servicesRouter from './routes/services.js';
import packagesRouter from './routes/packages.js';
import therapistsRouter from './routes/therapists.js';
import reviewsRouter from './routes/reviews.js';
import areasRouter from './routes/areas.js';
import faqsRouter from './routes/faqs.js';
import bookingsRouter from './routes/bookings.js';
import contactRouter from './routes/contact.js';
import contentRouter from './routes/content.js';
import linksRouter from './routes/links.js';
import imagesRouter from './routes/images.js';
import blogRouter from './routes/blog.js';
import locationsRouter from './routes/locations.js';
import caseStudiesRouter from './routes/caseStudies.js';
import authRouter from './routes/auth.js';
import adminRouter from './routes/admin.js';
import sitemapRouter from './routes/sitemap.js';

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 4000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());
app.use('/uploads', express.static(join(__dirname, '..', 'uploads')));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/sitemap.xml', sitemapRouter);

app.use('/api/services', servicesRouter);
app.use('/api/packages', packagesRouter);
app.use('/api/therapists', therapistsRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/areas', areasRouter);
app.use('/api/faqs', faqsRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/contact', contactRouter);
app.use('/api/content', contentRouter);
app.use('/api/links', linksRouter);
app.use('/api/images', imagesRouter);
app.use('/api/blog', blogRouter);
app.use('/api/locations', locationsRouter);
app.use('/api/case-studies', caseStudiesRouter);
app.use('/api/admin', authRouter);
app.use('/api/admin', adminRouter);

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`AJ Home Spa Services API listening on http://localhost:${port}`);
});
