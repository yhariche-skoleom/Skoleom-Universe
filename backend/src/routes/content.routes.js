const express = require('express');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth');
const ctrl = require('../controllers/content.controller');

const router = express.Router();

router.get('/', ctrl.list);
router.get('/featured', ctrl.featured);
router.get('/:id', optionalAuth, ctrl.detail);

router.post('/', authenticate, authorize('admin'), ctrl.create);
router.patch('/:id', authenticate, authorize('admin'), ctrl.update);
router.delete('/:id', authenticate, authorize('admin'), ctrl.remove);

module.exports = router;
