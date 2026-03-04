const express = require("express");
const db = require("../db");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, (req, res) => {
  const { title } = req.body;

  db.query(
    "INSERT INTO tasks (title, user_email) VALUES (?, ?)",
    [title, req.email],
    () => res.json({ message: "Task added" })
  );
});

router.get("/", auth, (req, res) => {
  db.query(
    "SELECT * FROM tasks WHERE user_email=?",
    [req.email],
    (err, result) => res.json(result)
  );
});

router.delete("/:id", auth, (req, res) => {
  db.query(
    "DELETE FROM tasks WHERE id=? AND user_email=?",
    [req.params.id, req.email],
    () => res.json({ message: "Task deleted" })
  );
});

module.exports = router;
