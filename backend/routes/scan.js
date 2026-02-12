const express = require("express");
const data = require("./data");
const router = express.Router();

router.post("/verify", (req, res) => {
  const qr = req.body.qr;
  if (!qr) return res.send("Invalid QR");

  const [, id, time] = qr.split("-");
  const student = data.students.find(s => s.id === id);

  if (!student) return res.send("Invalid Student");
  if (!student.active) return res.send("Student Blocked");

  // QR expiry (10 mins)
  if (Date.now() - Number(time) > 10 * 60 * 1000)
    return res.send("QR Expired");

  // Daily entry limit
  const today = new Date().toDateString();
  if (data.attendance[id] === today)
    return res.send("Already Entered Today");

  // Mark attendance
  data.attendance[id] = today;

  // Log entry
  data.logs.push({
    id,
    name: student.name,
    time: new Date().toLocaleString(),
    status: "Granted"
  });

  res.json({ status:"Granted", student });
});

module.exports = router;
