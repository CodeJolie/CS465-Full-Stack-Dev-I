const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();  // <-- ADD THIS LINE

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],  // <-- ADD OPTIONS
  allowedHeaders: ['Content-Type', 'Authorization']      // <-- ADD Authorization
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// View engine setup (Handlebars)
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Serve static files (CSS, images, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/travlr')
  .then(() => {
    console.log('Connected to MongoDB database');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// API routes (includes auth and protected trip routes)
const apiRoutes = require('./app_api/routes');
app.use('/api', apiRoutes);

// Existing website routes (customer-facing pages)
const routes = require('./app_server/routes');
app.use('/', routes);

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});