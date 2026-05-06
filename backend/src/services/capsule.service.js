const { v4: uuid } = require('uuid');
const store = require('../data/store');
const AppError = require('../utils/AppError');

const list = async ({ contentId, productId } = {}) => {
  let items = Array.from(store.capsules.values());
  if (contentId) items = items.filter((c) => c.contentId === contentId);
  if (productId) items = items.filter((c) => c.productId === productId);

  return items.map((c) => ({
    ...c,
    product: store.products.get(c.productId),
    content: store.contents.get(c.contentId),
  }));
};

const getById = async (id) => {
  const cap = store.capsules.get(id);
  if (!cap) throw new AppError('Capsule not found', 404);
  return { ...cap, product: store.products.get(cap.productId) };
};

const getByContent = async (contentId) => {
  return Array.from(store.capsules.values())
    .filter((c) => c.contentId === contentId)
    .map((c) => ({ ...c, product: store.products.get(c.productId) }));
};

const create = async (data) => {
  const id = data.id || `cap-${uuid().slice(0, 6)}`;
  const capsule = { id, ...data, createdAt: new Date() };
  store.capsules.set(id, capsule);
  return capsule;
};

const update = async (id, updates) => {
  const cap = store.capsules.get(id);
  if (!cap) throw new AppError('Capsule not found', 404);
  Object.assign(cap, updates);
  store.capsules.set(id, cap);
  return cap;
};

const remove = async (id) => {
  if (!store.capsules.has(id)) throw new AppError('Capsule not found', 404);
  store.capsules.delete(id);
  return true;
};

module.exports = { list, getById, getByContent, create, update, remove };
