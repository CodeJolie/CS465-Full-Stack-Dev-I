const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  destination: { type: String, required: true },
  name: { type: String, required: true },
  length: { type: String, required: true },
  startDate: { type: String, required: true },
  resort: { type: String, required: true },
  perPerson: { type: Number, required: true, min: 0 }
});

module.exports = mongoose.model('Trip', tripSchema);