
const Database = require("better-sqlite3");
const path = require("path");

// Store the database inside the backend folder
const dbPath = path.join(__dirname, "guests.db");

const db = new Database(dbPath);

// Create guests table
db.prepare(`
    CREATE TABLE IF NOT EXISTS guests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        registered_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`).run();

// Export database connection
module.exports = db;
