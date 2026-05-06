const express = require('express');
const ctrl = require('../controllers/ecosystem.controller');

const router = express.Router();

router.get('/business-units', ctrl.businessUnits);
router.get('/stats', ctrl.stats);
router.get('/brands', ctrl.brands);

module.exports = router;
