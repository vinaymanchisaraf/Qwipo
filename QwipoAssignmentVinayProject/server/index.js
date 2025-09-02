const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Connect to SQLite database
const dbPath = path.join(__dirname, 'database.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database');
    }
});

// Create tables if they don't exist
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS customers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        first_name TEXT NOT NULL,
        last_name TEXT NOT NULL,
        phone_number TEXT NOT NULL UNIQUE
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS addresses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_id INTEGER NOT NULL,
        address_details TEXT NOT NULL,
        city TEXT NOT NULL,
        state TEXT NOT NULL,
        pin_code TEXT NOT NULL,
        FOREIGN KEY (customer_id) REFERENCES customers (id) ON DELETE CASCADE
    )`);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ message: 'Server is running!' });
});

// Get all customers
app.get('/api/customers', (req, res) => {
    const { search, page = 1, limit = 10, sortBy = 'id', order = 'ASC' } = req.query;
    const offset = (page - 1) * limit;

    let sql = 'SELECT * FROM customers';
    let countSql = 'SELECT COUNT(*) as total FROM customers';
    let params = [];

    if (search) {
        sql += ' WHERE first_name LIKE ? OR last_name LIKE ? OR phone_number LIKE ?';
        countSql += ' WHERE first_name LIKE ? OR last_name LIKE ? OR phone_number LIKE ?';
        params = [`%${search}%`, `%${search}%`, `%${search}%`];
    }

    sql += ` ORDER BY ${sortBy} ${order} LIMIT ? OFFSET ?`;
    
    // Get total count
    db.get(countSql, params, (err, countResult) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        // Get paginated results
        db.all(sql, [...params, parseInt(limit), parseInt(offset)], (err, rows) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({
                customers: rows,
                total: countResult.total,
                page: parseInt(page),
                totalPages: Math.ceil(countResult.total / limit)
            });
        });
    });
});

// Create a new customer
app.post('/api/customers', (req, res) => {
    const { first_name, last_name, phone_number } = req.body;
    
    if (!first_name || !last_name || !phone_number) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const sql = 'INSERT INTO customers (first_name, last_name, phone_number) VALUES (?, ?, ?)';
    db.run(sql, [first_name, last_name, phone_number], function(err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ error: 'Phone number already exists' });
            }
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ 
            message: 'Customer created successfully', 
            customer: { id: this.lastID, first_name, last_name, phone_number } 
        });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});