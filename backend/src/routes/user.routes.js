const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { authenticate, authorize } = require('../middleware/auth');
const ctrl = require('../controllers/user.controller');

const router = express.Router();

router.get('/me', authenticate, ctrl.me);
router.patch(
  '/me',
  authenticate,
  [
    body('firstName').optional().trim().notEmpty(),
    body('lastName').optional().trim().notEmpty(),
    body('avatar').optional().isString(),
  ],
  validate,
  ctrl.updateMe
);
router.get('/', authenticate, authorize('admin'), ctrl.list);

module.exports = router;
