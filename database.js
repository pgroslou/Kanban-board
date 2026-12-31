// database.js
const sqlite3 = require('sqlite3').verbose();

// Open or create the database file
const db = new sqlite3.Database('./products.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');

        // Initialize the table
        db.run(`
            CREATE TABLE IF NOT EXISTS Tasks (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                taskName TEXT NOT NULL,
                taskStatus TEXT NOT NULL,
                taskDetails TEXT)
        `, (tableErr) => {
            if (tableErr) {
                console.error('Error creating table:', tableErr.message);
            }
        });
    }
});

module.exports = db;
