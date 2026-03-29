// app_server/models/trips.js
const mongoose = require('mongoose');

// Define the Trip schema with validation
const tripSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  destination: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  length: {
    type: String,
    required: true
  },
  startDate: {
    type: String,
    required: true
  },
  resort: {
    type: String,
    required: true
  },
  perPerson: {
    type: Number,
    required: true,
    min: 0
  }
});

// Create and export the Trip model
module.exports = mongoose.model('Trip', tripSchema);