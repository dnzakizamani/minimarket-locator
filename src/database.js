const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, '../database.sqlite');

// Create or open database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database');
    }
});

// Create minimarkets table if it doesn't exist
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS minimarkets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        address TEXT NOT NULL,
        kelurahan TEXT NOT NULL,
        latitude REAL NOT NULL,
        longitude REAL NOT NULL,
        type TEXT DEFAULT 'Minimarket',
        products TEXT, -- JSON string
        opening_hours TEXT,
        contact TEXT
    )`);
    
    // Check if table is empty, then populate with initial data
    db.get("SELECT COUNT(*) as count FROM minimarkets", (err, row) => {
        if (err) {
            console.error('Error checking table:', err.message);
        } else if (row.count === 0) {
            // Insert initial data
            const initialData = [
                {
                    name: "Indomaret Pemuda",
                    address: "Jl. Pemuda No. 123, Semarang Tengah",
                    kelurahan: "Pemuda",
                    latitude: -6.9797,
                    longitude: 110.4145,
                    type: "Minimarket",
                    products: JSON.stringify(["Food", "Beverages", "Daily Essentials"]),
                    opening_hours: "24 hours",
                    contact: "024-1234567"
                },
                {
                    name: "Alfamart Pandanaran",
                    address: "Jl. Pandanaran No. 45, Semarang Selatan",
                    kelurahan: "Pandanaran",
                    latitude: -6.9851,
                    longitude: 110.4122,
                    type: "Minimarket",
                    products: JSON.stringify(["Food", "Beverages", "Personal Care"]),
                    opening_hours: "06:00-23:00",
                    contact: "024-2345678"
                },
                {
                    name: "Indomaret Simpang Lima",
                    address: "Jl. Pandanaran No. 30, Semarang Tengah",
                    kelurahan: "Simpang Lima",
                    latitude: -6.9811,
                    longitude: 110.4118,
                    type: "Minimarket",
                    products: JSON.stringify(["Food", "Beverages", "Household Items"]),
                    opening_hours: "24 hours",
                    contact: "024-3456789"
                },
                {
                    name: "Circle K Gajahmada",
                    address: "Jl. Gajahmada No. 18, Semarang Tengah",
                    kelurahan: "Gajahmada",
                    latitude: -6.9805,
                    longitude: 110.4056,
                    type: "Minimarket",
                    products: JSON.stringify(["Food", "Beverages", "Fuel"]),
                    opening_hours: "24 hours",
                    contact: "024-4567890"
                },
                {
                    name: "Alfamart MT Haryono",
                    address: "Jl. MT Haryono No. 89, Semarang Selatan",
                    kelurahan: "Karang Ayu",
                    latitude: -6.9880,
                    longitude: 110.4180,
                    type: "Minimarket",
                    products: JSON.stringify(["Food", "Beverages", "Daily Essentials"]),
                    opening_hours: "06:00-23:00",
                    contact: "024-5678901"
                },
                {
                    name: "Indomaret Ahmad Yani",
                    address: "Jl. Ahmad Yani No. 201, Semarang Utara",
                    kelurahan: "Karang Tengah",
                    latitude: -6.9670,
                    longitude: 110.4150,
                    type: "Minimarket",
                    products: JSON.stringify(["Food", "Beverages", "Electronics"]),
                    opening_hours: "24 hours",
                    contact: "024-6789012"
                },
                {
                    name: "Lawson Setiabudi",
                    address: "Jl. Setiabudi No. 55, Semarang Selatan",
                    kelurahan: "Setiabudi",
                    latitude: -6.9900,
                    longitude: 110.4200,
                    type: "Minimarket",
                    products: JSON.stringify(["Food", "Beverages", "Frozen Items"]),
                    opening_hours: "07:00-22:00",
                    contact: "024-7890123"
                },
                {
                    name: "Alfamart Pandean Lamper",
                    address: "Jl. Pandean Lamper Raya No. 12, Semarang Selatan",
                    kelurahan: "Pandean Lamper",
                    latitude: -7.0000,
                    longitude: 110.4100,
                    type: "Minimarket",
                    products: JSON.stringify(["Food", "Beverages", "Household Items"]),
                    opening_hours: "06:00-23:00",
                    contact: "024-8901234"
                },
                {
                    name: "Indomaret Semarang Baru",
                    address: "Jl. Sisingamangaraja No. 45, Semarang Utara",
                    kelurahan: "Tlogosari Kulon",
                    latitude: -6.9600,
                    longitude: 110.4200,
                    type: "Minimarket",
                    products: JSON.stringify(["Food", "Beverages", "Health Products"]),
                    opening_hours: "24 hours",
                    contact: "024-9012345"
                },
                {
                    name: "Alfamart Sri Ratu",
                    address: "Jl. Sri Ratu No. 18, Semarang Tengah",
                    kelurahan: "Sri Ratu",
                    latitude: -6.9750,
                    longitude: 110.4000,
                    type: "Minimarket",
                    products: JSON.stringify(["Food", "Beverages", "Daily Essentials"]),
                    opening_hours: "06:00-23:00",
                    contact: "024-0123456"
                },
                {
                    name: "Indomaret Wonosari",
                    address: "Jl. Wonosari Raya No. 102, Semarang Selatan",
                    kelurahan: "Wonosari",
                    latitude: -6.9950,
                    longitude: 110.4050,
                    type: "Minimarket",
                    products: JSON.stringify(["Food", "Beverages", "Household Items"]),
                    opening_hours: "24 hours",
                    contact: "024-1230456"
                },
                {
                    name: "Alfamart Kaligawe",
                    address: "Jl. Kaligawe Raya No. 78, Semarang Utara",
                    kelurahan: "Kaligawe",
                    latitude: -6.9550,
                    longitude: 110.4000,
                    type: "Minimarket",
                    products: JSON.stringify(["Food", "Beverages", "Personal Care"]),
                    opening_hours: "06:00-23:00",
                    contact: "024-2340567"
                }
            ];
            
            const stmt = db.prepare(`INSERT INTO minimarkets 
                (name, address, kelurahan, latitude, longitude, type, products, opening_hours, contact) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
                
            initialData.forEach(item => {
                stmt.run([
                    item.name, 
                    item.address, 
                    item.kelurahan, 
                    item.latitude, 
                    item.longitude, 
                    item.type, 
                    item.products, 
                    item.opening_hours, 
                    item.contact
                ]);
            });
            
            stmt.finalize();
            console.log('Initial data inserted into database');
        }
    });
});

module.exports = db;