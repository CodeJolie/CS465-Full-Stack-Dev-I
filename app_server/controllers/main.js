// app_server/controllers/main.js
const fs = require('fs');
const path = require('path');
// REMOVED: const Trip = require('../models/trips');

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

// Controller function for the travel page - NOW CALLS THE API
const travel = async (req, res) => {
    try {
        // Use the API endpoint (same server, port 3000)
        const response = await fetch(`http://localhost:${process.env.PORT || 3000}/api/trips`);
        if (!response.ok) {
            throw new Error(`API responded with status ${response.status}`);
        }
        const trips = await response.json();
        res.render('travel', {
            title: 'Travel Packages - Travlr Getaways',
            trips: trips
        });
    } catch (err) {
        console.error('Error fetching trips from API:', err);
        res.status(500).render('error', {
            title: 'Error',
            message: 'Could not load travel packages. Please try again later.'
        });
    }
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