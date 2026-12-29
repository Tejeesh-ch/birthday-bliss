
const Database = require("better-sqlite3");
const path = require("path");

// Database location
const dbPath = path.join(__dirname, "guests.db");

const db = new Database(dbPath);

// GUESTS TABLE
db.prepare(`
    CREATE TABLE IF NOT EXISTS guests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        registered_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`).run();

// EVENT SETTINGS TABLE
db.prepare(`
    CREATE TABLE IF NOT EXISTS event_settings (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        name TEXT NOT NULL,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        venue TEXT NOT NULL,
        address TEXT NOT NULL,
        message TEXT NOT NULL
    )
`).run();

// Export database connection
module.exports = db;
