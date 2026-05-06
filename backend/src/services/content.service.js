const store = require('../data/store');
const AppError = require('../utils/AppError');
const { v4: uuid } = require('uuid');

const list = async ({ category, type, featured, search, limit = 24, offset = 0 } = {}) => {
  let items = Array.from(store.contents.values());

  if (category) items = items.filter((c) => c.category === category);
  if (type) items = items.filter((c) => c.type === type);
  if (featured !== undefined) items = items.filter((c) => c.featured === Boolean(featured));
  if (search) {
    const q = search.toLowerCase();
    items = items.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.genres.some((g) => g.toLowerCase().includes(q))
    );
  }

  return {
    total: items.length,
    items: items.slice(offset, offset + limit),
  };
};

const getById = async (id) => {
  const content = store.contents.get(id);
  if (!content) throw new AppError('Content not found', 404);
  return content;
};

/** Returns content + populated capsules + products for player. */
const getWithCapsules = async (id) => {
  const content = await getById(id);
  const capsules = Array.from(store.capsules.values())
    .filter((cap) => cap.contentId === id)
    .map((cap) => {
      const product = store.products.get(cap.productId);
      return { ...cap, product };
    });
  return { ...content, capsules };
};

const featuredContent = async () => {
  const items = Array.from(store.contents.values()).filter((c) => c.featured);
  return items;
};

const create = async (data) => {
  const id = data.id || `content-${uuid()}`;
  const content = {
    id,
    capsuleIds: [],
    featured: false,
    ...data,
    createdAt: new Date(),
  };
  store.contents.set(id, content);
  return content;
};

const update = async (id, updates) => {
  const content = store.contents.get(id);
  if (!content) throw new AppError('Content not found', 404);
  Object.assign(content, updates);
  store.contents.set(id, content);
  return content;
};

const remove = async (id) => {
  if (!store.contents.has(id)) throw new AppError('Content not found', 404);
  store.contents.delete(id);
  return true;
};

module.exports = { list, getById, getWithCapsules, featuredContent, create, update, remove };
