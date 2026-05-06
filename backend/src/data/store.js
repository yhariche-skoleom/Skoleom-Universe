/**
 * In-memory data store.
 * In production, replace by MongoDB/PostgreSQL/DynamoDB driver.
 * Same interface, so services don't need changes.
 */

const { products, contents, capsules, brands } = require('./catalog.data');
const { businessUnits, stats } = require('./ecosystem.data');

const store = {
  users: new Map(),
  products: new Map(products.map((p) => [p.id, p])),
  contents: new Map(contents.map((c) => [c.id, c])),
  capsules: new Map(capsules.map((c) => [c.id, c])),
  brands: new Map(brands.map((b) => [b.id, b])),
  orders: new Map(),
  carts: new Map(),
  favorites: new Map(),
  watchHistory: new Map(),
  analyticsEvents: [],
  businessUnits,
  stats,
};

module.exports = store;
