const express = require('express');
const { authenticate, authorize } = require('../middleware/auth');
const analyticsService = require('../services/analytics.service');
const userService = require('../services/user.service');
const orderService = require('../services/order.service');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

router.use(authenticate, authorize('admin'));

router.get(
  '/overview',
  asyncHandler(async (_req, res) => {
    const dashboard = await analyticsService.dashboard();
    const users = await userService.list({ limit: 10, offset: 0 });
    const orders = await orderService.listAll();
    res.json({
      success: true,
      data: {
        dashboard: dashboard.summary,
        recentOrders: orders.slice(0, 10),
        recentUsers: users.items,
      },
    });
  })
);

module.exports = router;
