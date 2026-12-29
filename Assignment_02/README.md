# Assignment 2: Library Management System

A responsive Library Management System built with HTML, CSS, JavaScript, Node.js, and Express.js. Book records are managed through the web page using HTTP requests to the Express backend.

## Features

- Display all books
- Add a new book
- Update book details
- Delete a book
- Search by title, author, or category
- Responsive layout and live collection statistics
- Form validation and user feedback

## Project structure

```
Assignment_02/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── server.js
├── package.json
└── README.md
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## API routes

| Method | Endpoint | Operation |
| --- | --- | --- |
| GET | /api/books | Display all books |
| POST | /api/books | Add a new book |
| PUT | /api/books/:id | Update book details |
| DELETE | /api/books/:id | Delete a book |

## Book fields

Each book contains an automatically assigned `id`, `title`, `author`, `category`, and `year`.

## Note

This assignment uses an in-memory array for book records. Changes are available while the server is running and reset when the server restarts.