
const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

// Use the hosting platform's port, or 3000 locally
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Birthday Bliss Guest Registration API is running!");
});

// Register a guest
app.post("/api/guests", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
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

// Get all registered guests
app.get("/api/guests", (req, res) => {
    const guests = db.prepare(
        "SELECT * FROM guests ORDER BY id DESC"
    ).all();

    res.json(guests);
});

// Get total guest count
app.get("/api/guests/count", (req, res) => {
    const result = db.prepare(
        "SELECT COUNT(*) AS total FROM guests"
    ).get();

    res.json(result);
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Birthday Bliss server running on port ${PORT}`);
});
