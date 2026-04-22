const express = require('express');
const router = express.Router();
const { optimizeRoute, saveRoute, optimizeTSP, getHistory } = require('../controllers/routeController');
const { validateOptimizeRoute, validateTSP, validateSaveRoute } = require('../middleware/validation');

// Route endpoints with validation
router.post('/optimize', validateOptimizeRoute, optimizeRoute);
router.post('/save', validateSaveRoute, saveRoute);
router.post('/tsp', validateTSP, optimizeTSP);
router.get('/history', getHistory);

module.exports = router;