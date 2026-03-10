// app_server/routes.js
const express = require('express');
const router = express.Router();
const ctrlMain = require('../app_server/controllers/main');

// Define routes for each page
router.get('/', ctrlMain.index);           // Homepage
router.get('/about', ctrlMain.about);      // About page
router.get('/rooms', ctrlMain.rooms);      // Rooms page
router.get('/meals', ctrlMain.meals);      // Meals page
router.get('/news', ctrlMain.news);        // News page
router.get('/travel', ctrlMain.travel);    // Travel page
router.get('/contact', ctrlMain.contact);  // Contact page

module.exports = router;