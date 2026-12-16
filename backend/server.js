
const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

const frontendPath = path.join(__dirname, "..");

app.use(cors());
app.use(express.json());

// Serve the website
app.get("/", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

app.get("/style.css", (req, res) => {
    res.sendFile(path.join(frontendPath, "style.css"));
});

app.get("/script.js", (req, res) => {
    res.sendFile(path.join(frontendPath, "script.js"));
});

// API health check
app.get("/health", (req, res) => {
    res.send("Birthday Bliss API is running!");
});

// Guest registration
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

// Get guests
app.get("/api/guests", (req, res) => {
    const guests = db.prepare(
        "SELECT * FROM guests ORDER BY id DESC"
    ).all();

    res.json(guests);
});

// Guest count
app.get("/api/guests/count", (req, res) => {
    const result = db.prepare(
        "SELECT COUNT(*) AS total FROM guests"
    ).get();

    res.json(result);
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Birthday Bliss running on port ${PORT}`);
});
