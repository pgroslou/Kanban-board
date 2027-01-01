// index.js
const express = require('express');
const db = require('./database');

const app = express();
const PORT = 2500;

app.use(express.json());
app.use(express.static('public')); // Serves your HTML UI

// GET: Retrieve all Tasks
app.get('/tasks', (req, res) => {
    const sql = 'SELECT * FROM Tasks';
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ data: rows });
    });
});

// POST: Add a new product
app.post('/tasks', (req, res) => {
    const { taskName, taskStatus, taskDetails } = req.body;
    const sql = 'INSERT INTO Tasks (taskName, taskStatus, taskDetails) VALUES (?, ?, ?)';

    db.run(sql, [taskName, taskStatus, taskDetails], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id: this.lastID, taskName, taskStatus, taskDetails });
    });
});

// DELETE: Remove a product by ID
app.delete('/tasks/:id', (req, res) => {
    const sql = 'DELETE FROM Tasks WHERE id = ?';
    db.run(sql, req.params.id, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Deleted successfully' });
    });
});

// PATCH: Update Task Status
app.patch('/taskstatus/:id', (req, res) => {
    const { id } = req.params;
    const { taskStatus } = req.body;
    const sql = `UPDATE Tasks SET taskStatus=? WHERE id=${id}`;

    db.run(sql, [taskStatus], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ id: this.lastID, taskStatus });
    });
});

// PATCH: Update Task
app.patch('/task/:id', (req, res) => {
    const { id } = req.params;
    const { taskName, taskStatus, taskDetails } = req.body;
    const sql = `UPDATE Tasks SET taskName=?, taskStatus=?, taskDetails=? WHERE id=${id}`;

    db.run(sql, [taskName, taskStatus, taskDetails], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ id: this.lastID, taskName, taskStatus, taskDetails });
    });
});

// GET: Retrieve Task
app.get('/task/:id', (req, res) => {
    const { id } = req.params;
    const sql = `SELECT * FROM Tasks WHERE id=${id}`;
    db.all(sql, [], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ data: row });
    });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
