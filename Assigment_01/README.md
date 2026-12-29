# Assignment 1: Product Management REST API

A CRUD REST API built with Node.js and Express.js.

## Product fields

- id
- name
- category
- price
- quantity

## Setup

```bash
npm install
npm run dev
```

The server runs at `http://localhost:3000`.

## API routes

| Method | Route | Description |
| --- | --- | --- |
| GET | /products | Display all products |
| GET | /products/:id | Display one product |
| POST | /products | Add a product |
| PUT | /products/:id | Update a product |
| DELETE | /products/:id | Delete a product |
| GET | /products/category/:category | Filter products by category |

## Example POST/PUT JSON body

```json
{
  "name": "Monitor",
  "category": "Electronics",
  "price": 12000,
  "quantity": 8
}
```

The API uses an in-memory array, so product changes reset when the server restarts.
