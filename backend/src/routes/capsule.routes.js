const express = require('express');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth');
const ctrl = require('../controllers/capsule.controller');

const router = express.Router();

router.get('/', ctrl.list);
router.get('/by-content/:contentId', ctrl.byContent);
router.get('/:id', ctrl.detail);
router.post('/:id/click', optionalAuth, ctrl.click);

router.post('/', authenticate, authorize('admin'), ctrl.create);
router.patch('/:id', authenticate, authorize('admin'), ctrl.update);
router.delete('/:id', authenticate, authorize('admin'), ctrl.remove);

module.exports = router;
