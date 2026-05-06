const asyncHandler = require('../utils/asyncHandler');
const store = require('../data/store');

exports.businessUnits = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const all = [
    ...store.businessUnits.satellites,
    ...store.businessUnits.platformInc,
    ...store.businessUnits.nexusPark,
  ];
  const filtered = category ? all.filter((b) => b.category === category) : all;
  res.json({
    success: true,
    items: filtered,
    grouped: store.businessUnits,
  });
});

exports.stats = asyncHandler(async (_req, res) => {
  res.json({ success: true, data: store.stats });
});

exports.brands = asyncHandler(async (req, res) => {
  const { category } = req.query;
  let items = Array.from(store.brands.values());
  if (category) items = items.filter((b) => b.category === category);
  res.json({ success: true, items });
});
