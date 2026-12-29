# Assignment 3: Static File & Custom Header Server in Node.js

A basic HTTP server created with Node.js built-in `http` module and `http.createServer()`. It demonstrates plain-text, HTML, and JSON responses, HTTP status codes, and custom response headers.

## Requirements

- Node.js
- No external npm packages required

## Run the server

```bash
node server.js
```

Or:

```bash
npm start
```

The server starts at http://localhost:3000.

## Routes

| Method | Route | Status | Response |
| --- | --- | --- | --- |
| GET | / | 200 | Plain-text greeting |
| GET | /about | 200 | HTML page with custom headers |
| GET | /info | 200 | JSON containing server and request metadata |
| ANY | Any other route | 404 | JSON error message |

## Headers

The server sends `Cache-Control: no-store` and `X-Powered-By: Node.js HTTP Server` on responses. The `/about` route also sends `X-Page-Name: About`. Each route sets the appropriate `Content-Type`.

## Test in a browser

Open these URLs:

- http://localhost:3000/
- http://localhost:3000/about
- http://localhost:3000/info

Try an unknown route such as http://localhost:3000/contact to see the 404 response.