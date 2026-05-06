const express = require('express');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth');
const ctrl = require('../controllers/analytics.controller');

const router = express.Router();

router.post('/track', optionalAuth, ctrl.track);
router.get('/dashboard', authenticate, authorize('admin'), ctrl.dashboard);

module.exports = router;
