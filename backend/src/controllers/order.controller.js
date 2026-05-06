const asyncHandler = require('../utils/asyncHandler');
const orderService = require('../services/order.service');

/* CART */
exports.getCart = asyncHandler(async (req, res) => {
  const cart = await orderService.getCart(req.user.id);
  res.json({ success: true, data: cart });
});

exports.addToCart = asyncHandler(async (req, res) => {
  const cart = await orderService.addToCart(req.user.id, req.body);
  res.json({ success: true, data: cart });
});

exports.updateCartItem = asyncHandler(async (req, res) => {
  const cart = await orderService.updateCartItem(req.user.id, req.params.itemId, req.body);
  res.json({ success: true, data: cart });
});

exports.removeFromCart = asyncHandler(async (req, res) => {
  const cart = await orderService.removeFromCart(req.user.id, req.params.itemId);
  res.json({ success: true, data: cart });
});

exports.clearCart = asyncHandler(async (req, res) => {
  const cart = await orderService.clearCart(req.user.id);
  res.json({ success: true, data: cart });
});

/* ORDERS */
exports.checkout = asyncHandler(async (req, res) => {
  const order = await orderService.checkout(req.user.id, req.body);
  res.status(201).json({ success: true, data: order });
});

exports.myOrders = asyncHandler(async (req, res) => {
  const orders = await orderService.listForUser(req.user.id);
  res.json({ success: true, items: orders });
});

exports.detail = asyncHandler(async (req, res) => {
  const order = await orderService.getById(req.params.id, req.user.id);
  res.json({ success: true, data: order });
});

exports.listAll = asyncHandler(async (_req, res) => {
  const orders = await orderService.listAll();
  res.json({ success: true, items: orders });
});
