const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory book records
let books = [
    { id: 1, title: 'The Alchemist', author: 'Paulo Coelho', category: 'Fiction', year: 1988 },
    { id: 2, title: 'Atomic Habits', author: 'James Clear', category: 'Self-help', year: 2018 },
    { id: 3, title: 'Wings of Fire', author: 'A. P. J. Abdul Kalam', category: 'Biography', year: 1999 }
];
let nextId = 4;

function validateBook(data) {
    const { title, author, category, year } = data;
    if (
        typeof title !== 'string' || !title.trim() ||
        typeof author !== 'string' || !author.trim() ||
        typeof category !== 'string' || !category.trim() ||
        year === undefined || !Number.isInteger(Number(year)) ||
        Number(year) < 0 || Number(year) > new Date().getFullYear()
    ) {
        return 'Please provide a valid title, author, category, and publication year.';
    }
    return null;
}

// GET: Display all books
app.get('/api/books', (req, res) => {
    res.status(200).json(books);
});

// POST: Add a new book
app.post('/api/books', (req, res) => {
    const error = validateBook(req.body);
    if (error) return res.status(400).json({ message: error });

    const book = {
        id: nextId++,
        title: req.body.title.trim(),
        author: req.body.author.trim(),
        category: req.body.category.trim(),
        year: Number(req.body.year)
    };

    books.push(book);
    res.status(201).json({ message: 'Book added successfully.', book });
});

// PUT: Update book details
app.put('/api/books/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        return res.status(400).json({ message: 'Book ID must be a number.' });
    }

    const index = books.findIndex(book => book.id === id);
    if (index === -1) return res.status(404).json({ message: 'Book not found.' });

    const error = validateBook(req.body);
    if (error) return res.status(400).json({ message: error });

    books[index] = {
        id,
        title: req.body.title.trim(),
        author: req.body.author.trim(),
        category: req.body.category.trim(),
        year: Number(req.body.year)
    };

    res.status(200).json({ message: 'Book updated successfully.', book: books[index] });
});

// DELETE: Delete a book
app.delete('/api/books/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        return res.status(400).json({ message: 'Book ID must be a number.' });
    }

    const index = books.findIndex(book => book.id === id);
    if (index === -1) return res.status(404).json({ message: 'Book not found.' });

    const [deletedBook] = books.splice(index, 1);
    res.status(200).json({ message: 'Book deleted successfully.', book: deletedBook });
});

// Invalid JSON and unexpected errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ message: 'Invalid JSON data.' });
    }
    res.status(500).json({ message: 'Internal server error.' });
});

app.listen(PORT, () => {
    console.log(`Library Management System running at http://localhost:${PORT}`);
});