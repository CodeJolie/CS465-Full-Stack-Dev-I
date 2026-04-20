const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');
const authMiddleware = require('../middleware/auth');   // import middleware

// Public auth routes
const authRoutes = require('./auth');
router.use('/', authRoutes);

// Protected trip routes (require valid JWT)
router
  .route('/trips')
  .get(authMiddleware, tripsController.tripsList)
  .post(authMiddleware, tripsController.tripsAdd);

router
  .route('/trips/:tripCode')
  .get(authMiddleware, tripsController.tripsFindCode)
  .put(authMiddleware, tripsController.tripsUpdate)
  .delete(authMiddleware, tripsController.tripsDelete);

module.exports = router;