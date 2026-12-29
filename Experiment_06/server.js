
const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Read HTML file
const html = fs.readFileSync('index.html', 'utf8');

// Home Route
app.get('/', (req, res) => {
    res.send(html);
});

// About Route
app.get('/about', (req, res) => {
    res.send(`
        <h1>About Page</h1>
        <a href="/">Home</a>
        <p>We are learning Node.js and Express.</p>
    `);
});

// Contact Route
app.get('/contact', (req, res) => {
    res.send(`
        <h1>Contact Page</h1>
        <a href="/">Home</a>
        <p>Email: student@example.com</p>
    `);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
