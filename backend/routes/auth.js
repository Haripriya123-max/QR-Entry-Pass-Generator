const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

const users = [
  { id: 1, email: "admin@gmail.com", password: "1234", role: "admin" },
  { id: 2, email: "security@gmail.com", password: "1234", role: "security" },
  { id: 3, email: "student@gmail.com", password: "1234", role: "student" }
];

router.post("/login", (req, res) => {
  const user = users.find(
    u => u.email === req.body.email && u.password === req.body.password
  );

  if (!user) return res.status(401).send("Invalid credentials");

  const token = jwt.sign({ role: user.role }, "secret");
  res.json({ token, role: user.role });
});

module.exports = router;
