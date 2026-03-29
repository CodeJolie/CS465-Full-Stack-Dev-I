// seed.js - Run this once to populate database
const mongoose = require('mongoose');
const Trip = require('./app_server/models/trips');
const tripsData = require('./data/trips.json');

async function seedDB() {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://127.0.0.1:27017/travlr');
    console.log('Connected to MongoDB');

    // Clear existing trips
    await Trip.deleteMany({});
    console.log('Cleared existing trips');

    // Insert trips
    const result = await Trip.insertMany(tripsData.trips);
    console.log(`${result.length} trips inserted successfully!`);

  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    mongoose.connection.close();
  }
}

// Run the function
seedDB();