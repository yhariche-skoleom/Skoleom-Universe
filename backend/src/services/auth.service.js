const jwt = require('jsonwebtoken');
const config = require('../config');
const userService = require('./user.service');
const AppError = require('../utils/AppError');

const signAccessToken = (user) =>
  jwt.sign({ userId: user.id, role: user.role }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });

const signRefreshToken = (user) =>
  jwt.sign({ userId: user.id }, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpiresIn,
  });

const register = async ({ email, password, firstName, lastName }) => {
  const user = await userService.create({ email, password, firstName, lastName });
  return {
    user,
    accessToken: signAccessToken(user),
    refreshToken: signRefreshToken(user),
  };
};

const login = async ({ email, password }) => {
  const user = await userService.findByEmail(email);
  if (!user) throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
  if (!user.isActive) throw new AppError('Account disabled', 403, 'ACCOUNT_DISABLED');

  const valid = await userService.verifyPassword(password, user.password);
  if (!valid) throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');

  const safe = userService.sanitize(user);
  return {
    user: safe,
    accessToken: signAccessToken(safe),
    refreshToken: signRefreshToken(safe),
  };
};

const refresh = async (refreshToken) => {
  if (!refreshToken) throw new AppError('Refresh token required', 401);
  let payload;
  try {
    payload = jwt.verify(refreshToken, config.jwt.refreshSecret);
  } catch {
    throw new AppError('Invalid refresh token', 401, 'INVALID_TOKEN');
  }
  const user = await userService.findById(payload.userId);
  if (!user || !user.isActive) throw new AppError('User invalid', 401);
  const safe = userService.sanitize(user);
  return { accessToken: signAccessToken(safe) };
};

module.exports = { register, login, refresh };
