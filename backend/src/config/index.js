/**
 * Centralized configuration loader.
 * Reads from env vars with sane defaults.
 */
require('dotenv').config();

const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 5000,

  jwt: {
    secret: process.env.JWT_SECRET || 'skoleom-dev-secret-change-in-production',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'skoleom-dev-refresh-secret',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  },

  cors: {
    allowedOrigins:
      process.env.NODE_ENV === 'production'
        ? (process.env.ALLOWED_ORIGINS || 'https://skoleom.com').split(',')
        : ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5000'],
  },

  bcrypt: {
    rounds: parseInt(process.env.BCRYPT_ROUNDS, 10) || 12,
  },

  aws: {
    region: process.env.AWS_REGION || 'eu-west-3',
    bucket: process.env.AWS_S3_BUCKET || 'skoleom-universe-content',
    cloudfront: process.env.AWS_CLOUDFRONT_URL || '',
  },

  redis: {
    url: process.env.REDIS_URL || 'redis://localhost:6379',
  },

  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY || '',
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || '',
  },
};

module.exports = config;
