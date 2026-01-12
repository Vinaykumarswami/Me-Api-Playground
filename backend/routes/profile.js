const express = require("express");
const router = express.Router();
const db = require("../db");

// GET profile
router.get("/profile", (req, res) => {
  db.get(`SELECT * FROM profile LIMIT 1`, (err, row) => {
    res.json(row);
  });
});

// GET projects by skill
router.get("/projects", (req, res) => {
  const skill = req.query.skill;
  db.all(
    `SELECT * FROM projects WHERE skill LIKE ?`,
    [`%${skill}%`],
    (err, rows) => res.json(rows)
  );
});

// GET top skills
router.get("/skills/top", (req, res) => {
  db.all(`SELECT skill FROM skills`, (err, rows) => res.json(rows));
});

// Search
router.get("/search", (req, res) => {
  const q = `%${req.query.q}%`;
  db.all(
    `SELECT * FROM projects WHERE title LIKE ? OR description LIKE ?`,
    [q, q],
    (err, rows) => res.json(rows)
  );
});

module.exports = router;
