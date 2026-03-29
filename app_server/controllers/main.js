// app_server/controllers/main.js
const fs = require('fs');
const path = require('path');
const Trip = require('../models/trips');

// const tripsData = JSON.parse(
//  fs.readFileSync(path.join(__dirname, '../data/trips.json'), 'utf8')
//);

// Controller function for the homepage
const index = (req, res) => {
    res.render('index', { 
        title: 'Travlr Getaways - Home' 
    });
};

// Controller function for the about page
const about = (req, res) => {
    res.render('about', { 
        title: 'About Us - Travlr Getaways' 
    });
};

// Controller function for the rooms page
const rooms = (req, res) => {
    res.render('rooms', { 
        title: 'Our Rooms - Travlr Getaways' 
    });
};

// Controller function for the meals page
const meals = (req, res) => {
    res.render('meals', { 
        title: 'Meals - Travlr Getaways' 
    });
};

// Controller function for the news page
const news = (req, res) => {
    res.render('news', { 
        title: 'News - Travlr Getaways' 
    });
};

// Controller function for the travel page
const travel = (req, res) => {
  // Fetch trips from the database
  Trip.find({})
    .then(trips => {
      res.render('travel', {
        title: 'Travel Packages - Travlr Getaways',
        trips: trips
      });
    })
    .catch(err => {
      console.error('Error fetching trips:', err);
      res.status(500).render('error', {
        title: 'Error',
        message: 'Could not load travel packages'
      });
    });
};

// Controller function for the contact page
const contact = (req, res) => {
    res.render('contact', { 
        title: 'Contact Us - Travlr Getaways' 
    });
};

// Export all controller functions
module.exports = {
    index,
    about,
    rooms,
    meals,
    news,
    travel,
    contact
};