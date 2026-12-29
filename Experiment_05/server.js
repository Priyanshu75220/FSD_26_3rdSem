
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// Sample employee data
let employees = [
    { id: 1, name: "Rahul", department: "IT", salary: 30000 },
    { id: 2, name: "Aman", department: "HR", salary: 25000 },
    { id: 3, name: "Priya", department: "Sales", salary: 28000 }
];

// 1. GET - Fetch all employees
app.get('/employees', (req, res) => {
    res.status(200).json(employees);
});

// GET - Fetch employee by ID
app.get('/employees/:id', (req, res) => {
    const id = Number(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    res.status(200).json(employee);
});

// 2. POST - Add new employee
app.post('/employees', (req, res) => {
    const { name, department, salary } = req.body;

    if (!name || !department || salary === undefined) {
        return res.status(400).json({
            message: "Please provide all employee details"
        });
    }

    const newEmployee = {
        id: employees.length
            ? Math.max(...employees.map(emp => emp.id)) + 1
            : 1,
        name,
        department,
        salary
    };

    employees.push(newEmployee);

    res.status(201).json({
        message: "Employee added successfully",
        employee: newEmployee
    });
});

// 3. PUT - Update employee
app.put('/employees/:id', (req, res) => {
    const id = Number(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    const { name, department, salary } = req.body;

    if (!name || !department || salary === undefined) {
        return res.status(400).json({
            message: "Please provide all employee details"
        });
    }

    employee.name = name;
    employee.department = department;
    employee.salary = salary;

    res.status(200).json({
        message: "Employee updated successfully",
        employee
    });
});

// 4. DELETE - Delete employee
app.delete('/employees/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    const deletedEmployee = employees.splice(index, 1);

    res.status(200).json({
        message: "Employee deleted successfully",
        employee: deletedEmployee[0]
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
