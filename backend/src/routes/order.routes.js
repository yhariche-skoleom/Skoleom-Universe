const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { authenticate, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/order.controller');

const router = express.Router();

// CART (user)
router.get('/cart', authenticate, ctrl.getCart);
router.post(
  '/cart',
  authenticate,
  [body('productId').notEmpty(), body('quantity').optional().isInt({ min: 1 })],
  validate,
  ctrl.addToCart
);
router.patch(
  '/cart/:itemId',
  authenticate,
  [body('quantity').isInt({ min: 0 })],
  validate,
  ctrl.updateCartItem
);
router.delete('/cart/:itemId', authenticate, ctrl.removeFromCart);
router.delete('/cart', authenticate, ctrl.clearCart);

// ORDERS
router.post('/checkout', authenticate, ctrl.checkout);
router.get('/me', authenticate, ctrl.myOrders);
router.get('/:id', authenticate, ctrl.detail);
router.get('/', authenticate, authorize('admin'), ctrl.listAll);

module.exports = router;
