const asyncHandler = require('../utils/asyncHandler');
const capsuleService = require('../services/capsule.service');
const analyticsService = require('../services/analytics.service');

exports.list = asyncHandler(async (req, res) => {
  const { contentId, productId } = req.query;
  const data = await capsuleService.list({ contentId, productId });
  res.json({ success: true, items: data });
});

exports.byContent = asyncHandler(async (req, res) => {
  const data = await capsuleService.getByContent(req.params.contentId);
  res.json({ success: true, items: data });
});

exports.detail = asyncHandler(async (req, res) => {
  const data = await capsuleService.getById(req.params.id);
  res.json({ success: true, data });
});

exports.click = asyncHandler(async (req, res) => {
  const cap = await capsuleService.getById(req.params.id);
  await analyticsService.trackEvent({
    type: 'capsule_click',
    capsuleId: cap.id,
    contentId: cap.contentId,
    productId: cap.productId,
    userId: req.user?.id,
  });
  res.json({ success: true, data: cap });
});

exports.create = asyncHandler(async (req, res) => {
  const cap = await capsuleService.create(req.body);
  res.status(201).json({ success: true, data: cap });
});

exports.update = asyncHandler(async (req, res) => {
  const cap = await capsuleService.update(req.params.id, req.body);
  res.json({ success: true, data: cap });
});

exports.remove = asyncHandler(async (req, res) => {
  await capsuleService.remove(req.params.id);
  res.json({ success: true });
});
