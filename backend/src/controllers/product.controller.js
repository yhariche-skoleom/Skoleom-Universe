const asyncHandler = require('../utils/asyncHandler');
const productService = require('../services/product.service');

exports.list = asyncHandler(async (req, res) => {
  const { category, brand, search, minPrice, maxPrice, limit, offset } = req.query;
  const data = await productService.list({
    category,
    brand,
    search,
    minPrice,
    maxPrice,
    limit: limit ? +limit : undefined,
    offset: offset ? +offset : undefined,
  });
  res.json({ success: true, ...data });
});

exports.detail = asyncHandler(async (req, res) => {
  const product = await productService.getById(req.params.id);
  res.json({ success: true, data: product });
});

exports.create = asyncHandler(async (req, res) => {
  const product = await productService.create(req.body);
  res.status(201).json({ success: true, data: product });
});

exports.update = asyncHandler(async (req, res) => {
  const product = await productService.update(req.params.id, req.body);
  res.json({ success: true, data: product });
});

exports.remove = asyncHandler(async (req, res) => {
  await productService.remove(req.params.id);
  res.json({ success: true });
});
