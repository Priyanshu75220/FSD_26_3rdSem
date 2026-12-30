# Assignment 5: Student Records REST API with MongoDB

A Student Record Management REST API built with Node.js, Express.js and MongoDB using Mongoose.

## Project structure

```text
Assignment_05/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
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

- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

## Setup

1. Open this folder in your terminal.
2. Install packages:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env`.
4. Set `MONGO_URI` in `.env` to your local MongoDB URI or MongoDB Atlas URI.
5. Start the API:

   ```bash
   npm start
   ```

The API runs at `http://localhost:5000`.

## API routes

| Method | Route | Description |
| --- | --- | --- |
| POST | `/students` | Create a student (201 Created) |
| GET | `/students` | Get all students |
| GET | `/students?minAge=20` | Get students whose age is at least 20 |
| GET | `/students/:id` | Get a student by MongoDB ID |
| PUT | `/students/:id` | Update student fields |
| DELETE | `/students/:id` | Delete a student |

## Student fields

- `name`: String, required
- `email`: String, required and unique
- `age`: Number, required, minimum 18
- `course`: String, required
- `enrollmentDate`: Date, defaults to the current date

## Example requests

### Create student

POST `/students` with JSON body:

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "age": 20,
  "course": "Computer Science"
}
```

### Update student

PUT `/students/MONGODB_STUDENT_ID` with any fields to update:

```json
{
  "age": 21,
  "course": "Information Technology"
}
```

### Find students by minimum age

GET `/students?minAge=20`

## Validation and error handling

- Invalid MongoDB ObjectIds return HTTP 400.
- Missing student records return HTTP 404.
- Duplicate email addresses return HTTP 400.
- Mongoose validation errors, including age below 18, return HTTP 400.
- Unexpected errors return HTTP 500.
- Update operations use MongoDB's `$set` and enable schema validators.

## Security note

Do not commit your real `.env` file or MongoDB credentials. The `.gitignore` excludes `.env`; use `.env.example` as a template.
