const asyncHandler = require('../utils/asyncHandler');
const analyticsService = require('../services/analytics.service');

exports.track = asyncHandler(async (req, res) => {
  const event = await analyticsService.trackEvent({
    ...req.body,
    userId: req.user?.id,
  });
  res.status(201).json({ success: true, data: event });
});

exports.dashboard = asyncHandler(async (_req, res) => {
  const data = await analyticsService.dashboard();
  res.json({ success: true, data });
});
