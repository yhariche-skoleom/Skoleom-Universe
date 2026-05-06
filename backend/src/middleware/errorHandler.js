const logger = require('../utils/logger');
const AppError = require('../utils/AppError');

const errorHandler = (err, req, res, _next) => {
  let error = err;

  if (!(error instanceof AppError)) {
    if (err.name === 'ValidationError') {
      error = new AppError(err.message, 400, 'VALIDATION_ERROR');
    } else if (err.name === 'JsonWebTokenError') {
      error = new AppError('Invalid token', 401, 'INVALID_TOKEN');
    } else if (err.name === 'TokenExpiredError') {
      error = new AppError('Token expired', 401, 'TOKEN_EXPIRED');
    } else if (err.code === 'LIMIT_FILE_SIZE') {
      error = new AppError('File too large', 413, 'FILE_TOO_LARGE');
    } else {
      error = new AppError(
        err.message || 'Internal server error',
        err.statusCode || 500,
        'INTERNAL_ERROR'
      );
    }
  }

  if (error.statusCode >= 500) {
    logger.error(`${error.statusCode} - ${error.message}`, {
      url: req.originalUrl,
      method: req.method,
      ip: req.ip,
      stack: err.stack,
    });
  } else {
    logger.warn(`${error.statusCode} - ${error.message} - ${req.method} ${req.originalUrl}`);
  }

  res.status(error.statusCode).json({
    success: false,
    status: error.status,
    code: error.code,
    message: error.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
