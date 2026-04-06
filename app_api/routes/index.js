const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');

// Define API routes
router
  .route('/trips')
  .get(tripsController.tripsList);          // GET all trips

router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindCode);       // GET a single trip

module.exports = router;