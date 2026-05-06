const asyncHandler = require('../utils/asyncHandler');
const userService = require('../services/user.service');

exports.me = asyncHandler(async (req, res) => {
  const user = await userService.findById(req.user.id);
  res.json({ success: true, data: userService.sanitize(user) });
});

exports.updateMe = asyncHandler(async (req, res) => {
  const user = await userService.update(req.user.id, req.body);
  res.json({ success: true, data: user });
});

exports.list = asyncHandler(async (req, res) => {
  const { limit = 50, offset = 0 } = req.query;
  const result = await userService.list({ limit: +limit, offset: +offset });
  res.json({ success: true, ...result });
});
