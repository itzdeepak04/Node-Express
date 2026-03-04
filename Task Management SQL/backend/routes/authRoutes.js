const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hash],
    () => res.json({ message: "User created" })
  );
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {
      if (!result.length)
        return res.status(400).json({ message: "User not found" });

      const match = await bcrypt.compare(password, result[0].password);
      if (!match)
        return res.status(400).json({ message: "Wrong password" });

      const token = jwt.sign(
        { email: result[0].email },
        "SECRET",
        { expiresIn: "1d" }
      );

      res.json({ token });
    }
  );
});

module.exports = router;
