const express = require("express");
const router = express.Router();
const pool = require("../db");
const bcrypt = require("bcrypt");

router.post("/signup", async (req, res) => {
    const { username, password, recovery_email } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    await pool.query(
        "INSERT INTO users (username, password_hash, recovery_email) VALUES ($1, $2, $3)",
        [username, hashed, recovery_email]
    );

    res.json({ message: "Signup successful" });
});

router.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = await pool.query(
        "SELECT * FROM users WHERE username = $1",
        [username]
    );

    if (user.rows.length === 0) {
        return res.status(400).json({ message: "User not found" });
    }

    const valid = await bcrypt.compare(password, user.rows[0].password_hash);

    if (!valid) {
        return res.status(400).json({ message: "Invalid password" });
    }

    res.json({ message: "Login success", user_id: user.rows[0].user_id });
});

module.exports = router;
