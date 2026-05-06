const bcrypt = require('bcryptjs');
const { v4: uuid } = require('uuid');
const store = require('../data/store');
const config = require('../config');
const AppError = require('../utils/AppError');

// Seed default admin
(async () => {
  if (store.users.size === 0) {
    const hash = await bcrypt.hash('SkoleomAdmin2024!', config.bcrypt.rounds);
    const adminId = uuid();
    store.users.set(adminId, {
      id: adminId,
      email: 'admin@skoleom.com',
      password: hash,
      firstName: 'Admin',
      lastName: 'Skoleom',
      role: 'admin',
      isActive: true,
      createdAt: new Date(),
      avatar: null,
    });

    const userHash = await bcrypt.hash('Demo2024!', config.bcrypt.rounds);
    const userId = uuid();
    store.users.set(userId, {
      id: userId,
      email: 'demo@skoleom.com',
      password: userHash,
      firstName: 'Demo',
      lastName: 'User',
      role: 'user',
      isActive: true,
      createdAt: new Date(),
      avatar: null,
    });
  }
})();

const sanitize = (user) => {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
};

const findById = async (id) => store.users.get(id) || null;

const findByEmail = async (email) => {
  for (const user of store.users.values()) {
    if (user.email.toLowerCase() === email.toLowerCase()) return user;
  }
  return null;
};

const create = async ({ email, password, firstName, lastName }) => {
  const existing = await findByEmail(email);
  if (existing) throw new AppError('Email already registered', 409, 'EMAIL_EXISTS');

  const hash = await bcrypt.hash(password, config.bcrypt.rounds);
  const id = uuid();
  const user = {
    id,
    email: email.toLowerCase(),
    password: hash,
    firstName,
    lastName,
    role: 'user',
    isActive: true,
    avatar: null,
    createdAt: new Date(),
  };
  store.users.set(id, user);
  return sanitize(user);
};

const verifyPassword = async (plain, hash) => bcrypt.compare(plain, hash);

const update = async (id, updates) => {
  const user = store.users.get(id);
  if (!user) throw new AppError('User not found', 404);

  const allowed = ['firstName', 'lastName', 'avatar'];
  for (const key of allowed) {
    if (updates[key] !== undefined) user[key] = updates[key];
  }
  store.users.set(id, user);
  return sanitize(user);
};

const list = async ({ limit = 50, offset = 0 } = {}) => {
  const all = Array.from(store.users.values()).map(sanitize);
  return { total: all.length, items: all.slice(offset, offset + limit) };
};

module.exports = { findById, findByEmail, create, verifyPassword, update, list, sanitize };
