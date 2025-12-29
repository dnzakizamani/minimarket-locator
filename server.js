// Simple server to serve the GIS application
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3332;

// Import database
const db = require('./src/database');

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/src', express.static(path.join(__dirname, 'src')));

// API endpoints for minimarket data
// Get all minimarkets
app.get('/api/minimarkets', (req, res) => {
    const sql = 'SELECT * FROM minimarkets';
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows.map(row => ({
            ...row,
            coordinates: [row.latitude, row.longitude],
            products: JSON.parse(row.products) // Parse products from JSON string
        })));
    });
});

// Get a specific minimarket by ID
app.get('/api/minimarkets/:id', (req, res) => {
    const id = req.params.id;
    const sql = 'SELECT * FROM minimarkets WHERE id = ?';
    db.get(sql, [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (row) {
            res.json({
                ...row,
                coordinates: [row.latitude, row.longitude],
                products: JSON.parse(row.products) // Parse products from JSON string
            });
        } else {
            res.status(404).json({ error: 'Minimarket not found' });
        }
    });
});

// Create a new minimarket
app.post('/api/minimarkets', (req, res) => {
    const { name, address, kelurahan, latitude, longitude, type, products, opening_hours, contact } = req.body;

    // Validate required fields
    if (!name || !address || !kelurahan || latitude === undefined || longitude === undefined) {
        res.status(400).json({ error: 'Missing required fields' });
        return;
    }

    const productsJson = JSON.stringify(products || []);
    const sql = `INSERT INTO minimarkets
        (name, address, kelurahan, latitude, longitude, type, products, opening_hours, contact)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    db.run(sql, [name, address, kelurahan, latitude, longitude, type, productsJson, opening_hours, contact], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(201).json({
            id: this.lastID,
            name,
            address,
            kelurahan,
            latitude,
            longitude,
            type,
            products,
            opening_hours,
            contact
        });
    });
});

// Update a minimarket
app.put('/api/minimarkets/:id', (req, res) => {
    const id = req.params.id;
    const { name, address, kelurahan, latitude, longitude, type, products, opening_hours, contact } = req.body;

    // Validate required fields
    if (!name || !address || !kelurahan || latitude === undefined || longitude === undefined) {
        res.status(400).json({ error: 'Missing required fields' });
        return;
    }

    const productsJson = JSON.stringify(products || []);
    const sql = `UPDATE minimarkets
        SET name = ?, address = ?, kelurahan = ?, latitude = ?, longitude = ?,
            type = ?, products = ?, opening_hours = ?, contact = ?
        WHERE id = ?`;

    db.run(sql, [name, address, kelurahan, latitude, longitude, type, productsJson, opening_hours, contact, id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (this.changes === 0) {
            res.status(404).json({ error: 'Minimarket not found' });
            return;
        }
        res.json({
            id: parseInt(id),
            name,
            address,
            kelurahan,
            latitude,
            longitude,
            type,
            products,
            opening_hours,
            contact
        });
    });
});

// Delete a minimarket
app.delete('/api/minimarkets/:id', (req, res) => {
    const id = req.params.id;
    const sql = 'DELETE FROM minimarkets WHERE id = ?';

    db.run(sql, [id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (this.changes === 0) {
            res.status(404).json({ error: 'Minimarket not found' });
            return;
        }
        res.json({ message: 'Minimarket deleted successfully' });
    });
});

// Serve static files and handle other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`GIS Minimarket Semarang app listening at http://localhost:${PORT}`);
});