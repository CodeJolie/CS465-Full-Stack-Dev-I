const Trip = require('../models/trips');

// GET: /api/trips - Returns all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find().sort({ start: 1 }); // Sorted by start date
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json({ "status": "error", "message": err.message });
  }
};

// GET: /api/trips/:tripCode - Returns a single trip by its unique code
const tripsFindCode = async (req, res) => {
  try {
    const trip = await Trip.findOne({ id: req.params.tripCode });
    if (!trip) {
      return res.status(404).json({ "status": "error", "message": "Trip not found" });
    }
    res.status(200).json(trip);
  } catch (err) {
    res.status(500).json({ "status": "error", "message": err.message });
  }
};

module.exports = { tripsList, tripsFindCode };