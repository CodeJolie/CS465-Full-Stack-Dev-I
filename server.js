const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// View engine setup (Handlebars)
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Serve static files (CSS, images, client-side JS) from the "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// Import and use the routes
const routes = require('./app_server/routes');
app.use('/', routes);

app.use(express.static('public'));

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});