
const express = require("express");
const path = require("path");
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

const frontendPath = path.join(__dirname, "..");

app.use(express.json());

// SERVE ONLY PUBLIC WEBSITE FILES
app.get("/", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

app.get("/style.css", (req, res) => {
    res.sendFile(path.join(frontendPath, "style.css"));
});

app.get("/script.js", (req, res) => {
    res.sendFile(path.join(frontendPath, "script.js"));
});

// API HEALTH CHECK
app.get("/health", (req, res) => {
    res.send("Birthday Bliss API is running!");
});

// GET SHARED EVENT DETAILS
app.get("/api/event", (req, res) => {
    try {
        const event = db.prepare(
            `SELECT name, date, time, venue, address, message
             FROM event_settings WHERE id = 1`
        ).get();

        res.json(event || null);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to load event details."
        });
    }
});

// SAVE SHARED EVENT DETAILS
// Requires ADMIN_KEY to be configured on the server.
app.post("/api/event", (req, res) => {
    const adminKey = process.env.ADMIN_KEY;

    if (!adminKey || req.get("x-admin-key") !== adminKey) {
        return res.status(403).json({
            message: "Only the website administrator can update event details."
        });
    }

    const { name, date, time, venue, address, message } = req.body;

    if (
        !name?.trim() ||
        !date ||
        !time ||
        !venue?.trim() ||
        !address?.trim() ||
        !message?.trim()
    ) {
        return res.status(400).json({
            message: "Please fill in all event details."
        });
    }

    try {
        db.prepare(`
            INSERT INTO event_settings
            (id, name, date, time, venue, address, message)
            VALUES (1, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET
                name = excluded.name,
                date = excluded.date,
                time = excluded.time,
                venue = excluded.venue,
                address = excluded.address,
                message = excluded.message
        `).run(
            name.trim(),
            date,
            time,
            venue.trim(),
            address.trim(),
            message.trim()
        );

        res.json({
            message: "Event details saved successfully!"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to save event details."
        });
    }
});

// REGISTER GUEST
app.post("/api/guests", (req, res) => {
    const { name, email } = req.body;

    if (!name?.trim() || !email?.trim()) {
        return res.status(400).json({
            message: "Please enter both name and email."
        });
    }

    try {
        const result = db.prepare(
            "INSERT INTO guests (name, email) VALUES (?, ?)"
        ).run(name.trim(), email.trim().toLowerCase());

        res.status(201).json({
            message: "Guest registered successfully!",
            guestId: result.lastInsertRowid
        });
    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                message: "This email is already registered."
            });
        }

        console.error(error);
        res.status(500).json({
            message: "Registration failed."
        });
    }
});

// GET GUESTS
app.get("/api/guests", (req, res) => {
    const guests = db.prepare(
        "SELECT * FROM guests ORDER BY id DESC"
    ).all();

    res.json(guests);
});

// GET GUEST COUNT
app.get("/api/guests/count", (req, res) => {
    const result = db.prepare(
        "SELECT COUNT(*) AS total FROM guests"
    ).get();

    res.json(result);
});

// START SERVER
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Birthday Bliss running on port ${PORT}`);
});
