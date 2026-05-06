const { validationResult } = require('express-validator');
const AppError = require('../utils/AppError');

/**
 * Centralized validation result handler.
 */
const validate = (req, _res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const formatted = errors.array().map((e) => ({
    field: e.path,
    message: e.msg,
    value: e.value,
  }));

  const err = new AppError('Validation failed', 400, 'VALIDATION_ERROR');
  err.errors = formatted;
  next(err);
};

module.exports = validate;
