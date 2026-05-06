const asyncHandler = require('../utils/asyncHandler');
const contentService = require('../services/content.service');
const analyticsService = require('../services/analytics.service');

exports.list = asyncHandler(async (req, res) => {
  const { category, type, featured, search, limit, offset } = req.query;
  const data = await contentService.list({
    category,
    type,
    featured: featured !== undefined ? featured === 'true' : undefined,
    search,
    limit: limit ? +limit : undefined,
    offset: offset ? +offset : undefined,
  });
  res.json({ success: true, ...data });
});

exports.featured = asyncHandler(async (_req, res) => {
  const data = await contentService.featuredContent();
  res.json({ success: true, items: data });
});

exports.detail = asyncHandler(async (req, res) => {
  const data = await contentService.getWithCapsules(req.params.id);
  await analyticsService.trackEvent({
    type: 'content_view',
    contentId: req.params.id,
    userId: req.user?.id,
  });
  res.json({ success: true, data });
});

exports.create = asyncHandler(async (req, res) => {
  const content = await contentService.create(req.body);
  res.status(201).json({ success: true, data: content });
});

exports.update = asyncHandler(async (req, res) => {
  const content = await contentService.update(req.params.id, req.body);
  res.json({ success: true, data: content });
});

exports.remove = asyncHandler(async (req, res) => {
  await contentService.remove(req.params.id);
  res.json({ success: true });
});
