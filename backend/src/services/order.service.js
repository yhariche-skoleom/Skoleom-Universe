const { v4: uuid } = require('uuid');
const store = require('../data/store');
const AppError = require('../utils/AppError');

/* ─── CART ─── */
const getCart = async (userId) => {
  if (!store.carts.has(userId)) {
    store.carts.set(userId, { userId, items: [], updatedAt: new Date() });
  }
  const cart = store.carts.get(userId);
  // hydrate
  const populated = cart.items.map((item) => ({
    ...item,
    product: store.products.get(item.productId),
  }));
  const total = populated.reduce(
    (s, i) => s + (i.product ? i.product.price * i.quantity : 0),
    0
  );
  return { ...cart, items: populated, total: Number(total.toFixed(2)) };
};

const addToCart = async (userId, { productId, quantity = 1, capsuleId = null }) => {
  const product = store.products.get(productId);
  if (!product) throw new AppError('Product not found', 404);

  if (!store.carts.has(userId)) {
    store.carts.set(userId, { userId, items: [], updatedAt: new Date() });
  }
  const cart = store.carts.get(userId);

  const existing = cart.items.find((i) => i.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({
      id: uuid(),
      productId,
      quantity,
      capsuleId,
      addedAt: new Date(),
    });
  }
  cart.updatedAt = new Date();
  return getCart(userId);
};

const updateCartItem = async (userId, itemId, { quantity }) => {
  const cart = store.carts.get(userId);
  if (!cart) throw new AppError('Cart not found', 404);
  const item = cart.items.find((i) => i.id === itemId);
  if (!item) throw new AppError('Item not in cart', 404);
  if (quantity <= 0) {
    cart.items = cart.items.filter((i) => i.id !== itemId);
  } else {
    item.quantity = quantity;
  }
  cart.updatedAt = new Date();
  return getCart(userId);
};

const removeFromCart = async (userId, itemId) => {
  const cart = store.carts.get(userId);
  if (!cart) throw new AppError('Cart not found', 404);
  cart.items = cart.items.filter((i) => i.id !== itemId);
  cart.updatedAt = new Date();
  return getCart(userId);
};

const clearCart = async (userId) => {
  if (store.carts.has(userId)) {
    store.carts.get(userId).items = [];
  }
  return getCart(userId);
};

/* ─── ORDERS ─── */
const checkout = async (userId, { paymentMethod = 'card', shippingAddress = null }) => {
  const cart = await getCart(userId);
  if (!cart.items.length) throw new AppError('Cart is empty', 400, 'EMPTY_CART');

  const id = `ord-${uuid().slice(0, 8).toUpperCase()}`;
  const order = {
    id,
    userId,
    items: cart.items.map((i) => ({
      productId: i.productId,
      productName: i.product?.name,
      productImage: i.product?.image,
      brand: i.product?.brand,
      quantity: i.quantity,
      unitPrice: i.product?.price,
      capsuleId: i.capsuleId,
    })),
    total: cart.total,
    currency: 'EUR',
    status: 'paid', // simulate payment success via Skoleom Pay
    paymentMethod,
    shippingAddress,
    createdAt: new Date(),
  };
  store.orders.set(id, order);
  await clearCart(userId);

  // analytics event
  store.analyticsEvents.push({
    type: 'purchase',
    userId,
    orderId: id,
    amount: order.total,
    timestamp: new Date(),
  });

  return order;
};

const listForUser = async (userId) => {
  return Array.from(store.orders.values())
    .filter((o) => o.userId === userId)
    .sort((a, b) => b.createdAt - a.createdAt);
};

const getById = async (id, userId) => {
  const order = store.orders.get(id);
  if (!order) throw new AppError('Order not found', 404);
  if (userId && order.userId !== userId) throw new AppError('Forbidden', 403);
  return order;
};

const listAll = async () =>
  Array.from(store.orders.values()).sort((a, b) => b.createdAt - a.createdAt);

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  checkout,
  listForUser,
  getById,
  listAll,
};
