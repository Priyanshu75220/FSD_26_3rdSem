
const http = require('http');
const PORT = 3000;
// Create HTTP server
const server = http.createServer((req, res) => {
    // Set status code
    res.statusCode = 200;
    // Set response headers
    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Access-Control-Allow-Origin', '*');
    // Send response
    res.end('Hello World');

});

// Start server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
