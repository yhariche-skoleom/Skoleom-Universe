const jwt = require('jsonwebtoken');
const config = require('../config');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const userService = require('../services/user.service');

/**
 * Verify JWT and attach user to request.
 */
const authenticate = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    throw new AppError('Authentication required', 401, 'NO_TOKEN');
  }

  const token = header.split(' ')[1];
  const decoded = jwt.verify(token, config.jwt.secret);

  const user = await userService.findById(decoded.userId);
  if (!user) throw new AppError('User no longer exists', 401, 'USER_NOT_FOUND');
  if (!user.isActive) throw new AppError('Account disabled', 403, 'ACCOUNT_DISABLED');

  req.user = { id: user.id, email: user.email, role: user.role };
  next();
});

/**
 * Restrict route access to specified roles.
 */
const authorize = (...roles) => (req, _res, next) => {
  if (!req.user) return next(new AppError('Authentication required', 401));
  if (!roles.includes(req.user.role)) {
    return next(new AppError('Insufficient permissions', 403, 'FORBIDDEN'));
  }
  next();
};

/**
 * Optional auth - attach user if token is present, otherwise continue.
 */
const optionalAuth = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return next();

  try {
    const decoded = jwt.verify(header.split(' ')[1], config.jwt.secret);
    const user = await userService.findById(decoded.userId);
    if (user && user.isActive) {
      req.user = { id: user.id, email: user.email, role: user.role };
    }
  } catch {
    // ignore - leave req.user undefined
  }
  next();
});

module.exports = { authenticate, authorize, optionalAuth };
