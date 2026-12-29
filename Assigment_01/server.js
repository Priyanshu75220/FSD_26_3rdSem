const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory product data
let products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 55000, quantity: 10 },
    { id: 2, name: "Mouse", category: "Accessories", price: 500, quantity: 25 },
    { id: 3, name: "Keyboard", category: "Accessories", price: 1200, quantity: 15 }
];

let nextId = 4;

// Validate product fields
function validateProduct(data) {
    const { name, category, price, quantity } = data;

    if (
        typeof name !== "string" || !name.trim() ||
        typeof category !== "string" || !category.trim() ||
        price === undefined || !Number.isFinite(Number(price)) || Number(price) < 0 ||
        quantity === undefined || !Number.isInteger(Number(quantity)) || Number(quantity) < 0
    ) {
        return "Please provide valid name, category, price, and quantity.";
    }

    return null;
}

// GET: Display all products
app.get('/products', (req, res) => {
    res.status(200).json(products);
});

// GET: Filter products by category
app.get('/products/category/:category', (req, res) => {
    const category = req.params.category.toLowerCase();

    const filteredProducts = products.filter(
        product => product.category.toLowerCase() === category
    );

    if (filteredProducts.length === 0) {
        return res.status(404).json({
            message: `No products found in category: ${req.params.category}`
        });
    }

    res.status(200).json(filteredProducts);
});

// GET: Display a particular product
app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ message: "Product ID must be a number." });
    }

    const product = products.find(product => product.id === id);

    if (!product) {
        return res.status(404).json({ message: "Product not found." });
    }

    res.status(200).json(product);
});

// POST: Add a new product
app.post('/products', (req, res) => {
    const error = validateProduct(req.body);

    if (error) {
        return res.status(400).json({ message: error });
    }

    const newProduct = {
        id: nextId++,
        name: req.body.name.trim(),
        category: req.body.category.trim(),
        price: Number(req.body.price),
        quantity: Number(req.body.quantity)
    };

    products.push(newProduct);
    res.status(201).json({
        message: "Product added successfully.",
        product: newProduct
    });
});

// PUT: Update an existing product
app.put('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ message: "Product ID must be a number." });
    }

    const productIndex = products.findIndex(product => product.id === id);

    if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found." });
    }

    const error = validateProduct(req.body);

    if (error) {
        return res.status(400).json({ message: error });
    }

    products[productIndex] = {
        id,
        name: req.body.name.trim(),
        category: req.body.category.trim(),
        price: Number(req.body.price),
        quantity: Number(req.body.quantity)
    };

    res.status(200).json({
        message: "Product updated successfully.",
        product: products[productIndex]
    });
});

// DELETE: Delete a product
app.delete('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ message: "Product ID must be a number." });
    }

    const productIndex = products.findIndex(product => product.id === id);

    if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found." });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    res.status(200).json({
        message: "Product deleted successfully.",
        product: deletedProduct
    });
});

// Handle invalid JSON and other errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ message: "Invalid JSON data." });
    }

    res.status(500).json({ message: "Internal server error." });
});

app.listen(PORT, () => {
    console.log(`Product Management API is running at http://localhost:${PORT}`);
});
