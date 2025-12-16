const express = require("express");
const router = express.Router();
const pool = require("../db");

router.post("/add", async (req, res) => {
    const { user_id, company_name, title, status } = req.body;

    const job = await pool.query(
        "INSERT INTO jobs (company_name, title, status) VALUES ($1, $2, $3) RETURNING job_id",
        [company_name, title, status]
    );

    await pool.query(
        "INSERT INTO applications (user_id, job_id, company_name) VALUES ($1, $2, $3)",
        [user_id, job.rows[0].job_id, company_name]
    );

    res.json({ message: "Application added" });
});

router.get("/:user_id", async (req, res) => {
    const { user_id } = req.params;

    const results = await pool.query(
        `SELECT j.company_name, j.title, a.applied_at, j.status 
         FROM applications a
         JOIN jobs j ON j.job_id = a.job_id
         WHERE a.user_id = $1`,
        [user_id]
    );

    res.json(results.rows);
});

module.exports = router;
