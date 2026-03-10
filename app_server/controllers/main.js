// app_server/controllers/main.js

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
    res.render('travel', { 
        title: 'Travel - Travlr Getaways' 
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