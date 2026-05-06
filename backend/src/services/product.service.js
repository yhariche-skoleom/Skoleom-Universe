const { v4: uuid } = require('uuid');
const store = require('../data/store');
const AppError = require('../utils/AppError');

const list = async ({ category, brand, search, minPrice, maxPrice, limit = 50, offset = 0 } = {}) => {
  let items = Array.from(store.products.values());

  if (category) items = items.filter((p) => p.category === category);
  if (brand) items = items.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
  if (minPrice !== undefined) items = items.filter((p) => p.price >= Number(minPrice));
  if (maxPrice !== undefined) items = items.filter((p) => p.price <= Number(maxPrice));
  if (search) {
    const q = search.toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  return {
    total: items.length,
    items: items.slice(offset, offset + limit),
  };
};

const getById = async (id) => {
  const product = store.products.get(id);
  if (!product) throw new AppError('Product not found', 404);
  return product;
};

const create = async (data) => {
  const id = data.id || `prod-${uuid()}`;
  const product = {
    id,
    sku: data.sku || `SKO-${id.slice(-6).toUpperCase()}`,
    stock: 0,
    rating: 0,
    tags: [],
    images: [],
    ...data,
    createdAt: new Date(),
  };
  store.products.set(id, product);
  return product;
};

const update = async (id, updates) => {
  const product = store.products.get(id);
  if (!product) throw new AppError('Product not found', 404);
  Object.assign(product, updates);
  store.products.set(id, product);
  return product;
};

const remove = async (id) => {
  if (!store.products.has(id)) throw new AppError('Product not found', 404);
  store.products.delete(id);
  return true;
};

module.exports = { list, getById, create, update, remove };
