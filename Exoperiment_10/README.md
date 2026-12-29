# Student Management REST API

A simple REST API built with Node.js, Express.js, MongoDB and Mongoose to manage student records.

## Features

- Add a student
- Retrieve all students
- Update a student by MongoDB ID
- Delete a student by MongoDB ID
- Validate required student fields using a Mongoose schema

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## Folder Structure

```text
Exoperiment_10/
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Requirements

- Node.js and npm
- MongoDB running locally, or a MongoDB Atlas connection string

## Setup

1. Open this folder in your terminal:

   ```bash
   cd Exoperiment_10
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a local `.env` file by copying `.env.example`:

   ```bash
   cp .env.example .env
   ```

4. Make sure the `MONGO_URI` value in `.env` points to your MongoDB database.

5. Start the API:

   ```bash
   npm start
   ```

   For development with automatic restart:

   ```bash
   npm run dev
   ```

The API runs at `http://localhost:3000` by default.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Add a new student |
| GET | `/students` | Retrieve all students |
| PUT | `/students/:id` | Update a student by ID |
| DELETE | `/students/:id` | Delete a student by ID |

## Example Student JSON

Send this as the raw JSON body for a POST request:

```json
{
  "name": "Priyanshu",
  "age": 20,
  "course": "B.Tech CSE",
  "email": "priyanshu@example.com"
}
```

For PUT, send the fields you want to update as JSON and use the student's MongoDB `_id` in the URL.

## Security

- The real `.env` file is ignored by Git.
- `node_modules/` is ignored by Git.
- Never commit database credentials or secrets.

## Author

Priyanshu Maurya
