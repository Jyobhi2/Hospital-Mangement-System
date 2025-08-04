//new test change
const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "jyothika@123", // Your MySQL Workbench password
    database: "hospital1"
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed: " + err.message);
    } else {
        console.log("Connected to MySQL database.");
    }
});

// User Registration
app.post("/register", async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query("INSERT INTO users (username, password) VALUES (?, ?)", [username, hashedPassword], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Database error" });
        }
        res.json({ message: "Registration successful" });
    });
});

// User Login
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    db.query("SELECT * FROM users WHERE username = ?", [username], async (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(401).json({ error: "Invalid username" });

        const user = results[0];
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) return res.status(401).json({ error: "Invalid password" });

        res.json({ message: "Login successful" });
    });
});

// Add Patient
app.post("/add-patient", (req, res) => {
    const { name, age, disease } = req.body;
    db.query("INSERT INTO patients (name, age, disease) VALUES (?, ?, ?)", [name, age, disease], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Patient added successfully" });
    });
});

// View Patients
app.get("/patients", (req, res) => {
    db.query("SELECT * FROM patients", (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Delete Patient
app.delete("/delete-patient/:id", (req, res) => {
    const patientId = req.params.id;
    db.query("DELETE FROM patients WHERE id = ?", [patientId], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Patient deleted successfully" });
    });
});

// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
