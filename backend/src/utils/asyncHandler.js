/**
 * Async route handler wrapper.
 * Catches promise rejections and forwards to Express error handler.
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

module.exports = asyncHandler;
