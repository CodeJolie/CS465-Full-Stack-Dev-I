const Trip = require('../models/trips');

// GET: all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find().sort({ startDate: 1 });
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// GET: single trip
const tripsFindCode = async (req, res) => {
  try {
    const trip = await Trip.findOne({ id: req.params.tripCode });
    if (!trip) return res.status(404).json({ status: "error", message: "Trip not found" });
    res.status(200).json(trip);
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// POST: create new trip
const tripsAdd = async (req, res) => {
  try {
    const newTrip = new Trip(req.body);
    const saved = await newTrip.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};

// PUT: update a trip
const tripsUpdate = async (req, res) => {
  try {
    const updated = await Trip.findOneAndUpdate(
      { id: req.params.tripCode },
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ status: "error", message: "Trip not found" });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ status: "error", message: err.message });
  }
};

// DELETE: remove a trip
const tripsDelete = async (req, res) => {
  try {
    const deleted = await Trip.findOneAndDelete({ id: req.params.tripCode });
    if (!deleted) return res.status(404).json({ status: "error", message: "Trip not found" });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

module.exports = { tripsList, tripsFindCode, tripsAdd, tripsUpdate, tripsDelete };