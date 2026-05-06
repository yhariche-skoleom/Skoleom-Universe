/**
 * SKOLEOM UNIVERSE - Server Entry Point
 * The global leader in Retail Media & Transmedia
 * Watch. Click. Buy.
 */

require('dotenv').config();
const app = require('./app');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

const server = app.listen(PORT, () => {
  logger.info(`╔════════════════════════════════════════════════════════════╗`);
  logger.info(`║                                                            ║`);
  logger.info(`║   🌍 SKOLEOM UNIVERSE API                                  ║`);
  logger.info(`║   Watch. Click. Buy.                                       ║`);
  logger.info(`║                                                            ║`);
  logger.info(`║   Environment : ${NODE_ENV.padEnd(43)}║`);
  logger.info(`║   Port        : ${String(PORT).padEnd(43)}║`);
  logger.info(`║   API Base    : http://localhost:${PORT}/api/v1${' '.repeat(13)}║`);
  logger.info(`║   Health      : http://localhost:${PORT}/health${' '.repeat(15)}║`);
  logger.info(`║                                                            ║`);
  logger.info(`╚════════════════════════════════════════════════════════════╝`);
});

// Graceful shutdown
const shutdown = (signal) => {
  logger.info(`${signal} received - shutting down gracefully...`);
  server.close(() => {
    logger.info('HTTP server closed.');
    process.exit(0);
  });
  setTimeout(() => {
    logger.error('Forced shutdown.');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

process.on('unhandledRejection', (err) => {
  logger.error('UNHANDLED REJECTION', err);
  shutdown('UNHANDLED_REJECTION');
});

process.on('uncaughtException', (err) => {
  logger.error('UNCAUGHT EXCEPTION', err);
  shutdown('UNCAUGHT_EXCEPTION');
});

module.exports = server;
