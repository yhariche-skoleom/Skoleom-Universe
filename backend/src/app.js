/**
 * SKOLEOM UNIVERSE - Express Application
 * Security-first, performance-optimized API.
 */

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const config = require('./config');
const logger = require('./utils/logger');
const errorHandler = require('./middleware/errorHandler');
const notFoundHandler = require('./middleware/notFoundHandler');

// Routes
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const contentRoutes = require('./routes/content.routes');
const productRoutes = require('./routes/product.routes');
const capsuleRoutes = require('./routes/capsule.routes');
const orderRoutes = require('./routes/order.routes');
const ecosystemRoutes = require('./routes/ecosystem.routes');
const analyticsRoutes = require('./routes/analytics.routes');
const adminRoutes = require('./routes/admin.routes');

const app = express();

/* ─────────────────────────────────────────────
 * SECURITY
 * ───────────────────────────────────────────── */
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'https:', 'blob:'],
        mediaSrc: ["'self'", 'https:', 'blob:'],
        connectSrc: ["'self'", 'https:'],
        frameSrc: ["'self'", 'https:'],
      },
    },
    crossOriginEmbedderPolicy: false,
  })
);

app.use(
  cors({
    origin: config.cors.allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  })
);

// Rate limiting (against brute-force / DDoS)
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
});
app.use('/api/', generalLimiter);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Too many auth attempts, please try again later.' },
});

/* ─────────────────────────────────────────────
 * PARSERS & PERFORMANCE
 * ───────────────────────────────────────────── */
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(compression());

if (config.env !== 'test') {
  app.use(morgan('combined', { stream: { write: (m) => logger.http(m.trim()) } }));
}

/* ─────────────────────────────────────────────
 * HEALTH & ROOT
 * ───────────────────────────────────────────── */
app.get('/health', (req, res) =>
  res.json({
    status: 'OK',
    service: 'Skoleom Universe API',
    motto: 'Watch. Click. Buy.',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    env: config.env,
  })
);

app.get('/', (req, res) =>
  res.json({
    message: '🌍 Welcome to Skoleom Universe API',
    tagline: 'The global leader in Retail Media & Transmedia',
    docs: '/api/v1',
    version: '1.0.0',
  })
);

/* ─────────────────────────────────────────────
 * API ROUTES — v1
 * ───────────────────────────────────────────── */
const apiBase = '/api/v1';

app.use(`${apiBase}/auth`, authLimiter, authRoutes);
app.use(`${apiBase}/users`, userRoutes);
app.use(`${apiBase}/content`, contentRoutes);
app.use(`${apiBase}/products`, productRoutes);
app.use(`${apiBase}/capsules`, capsuleRoutes);
app.use(`${apiBase}/orders`, orderRoutes);
app.use(`${apiBase}/ecosystem`, ecosystemRoutes);
app.use(`${apiBase}/analytics`, analyticsRoutes);
app.use(`${apiBase}/admin`, adminRoutes);

/* ─────────────────────────────────────────────
 * ERROR HANDLING
 * ───────────────────────────────────────────── */
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
