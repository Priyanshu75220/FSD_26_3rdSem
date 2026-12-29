const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    const requestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = requestUrl.pathname;

    // Common custom response headers
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Powered-By', 'Node.js HTTP Server');

    // GET /
    if (req.method === 'GET' && pathname === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/plain; charset=utf-8'
        });
        return res.end('Hello! Welcome to my Node.js HTTP server.');
    }

    // GET /about
    if (req.method === 'GET' && pathname === '/about') {
        const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About - Node.js Server</title>
</head>
<body>
    <h1>About This Server</h1>
    <p>This page is served using Node.js built-in http module and http.createServer().</p>
    <p>It demonstrates an HTML response with a custom HTTP header.</p>
</body>
</html>`;

        res.writeHead(200, {
            'Content-Type': 'text/html; charset=utf-8',
            'X-Page-Name': 'About'
        });
        return res.end(html);
    }

    // GET /info
    if (req.method === 'GET' && pathname === '/info') {
        const info = {
            server: {
                name: 'Node.js HTTP Server',
                port: PORT,
                nodeVersion: process.version
            },
            request: {
                method: req.method,
                url: req.url,
                path: pathname,
                httpVersion: req.httpVersion,
                headers: req.headers,
                remoteAddress: req.socket.remoteAddress
            }
        };

        res.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });
        return res.end(JSON.stringify(info, null, 2));
    }

    // Any other route or HTTP method
    res.writeHead(404, {
        'Content-Type': 'application/json; charset=utf-8'
    });
    res.end(JSON.stringify({
        status: 404,
        error: 'Not Found',
        message: `Route ${req.method} ${pathname} does not exist.`
    }, null, 2));
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`Available routes: /, /about, /info`);
});

server.on('error', (error) => {
    console.error('Server error:', error.message);
});