const express = require("express");
const data = require("./data");
const router = express.Router();

router.get("/students", (req,res)=>res.json(data.students));
router.get("/security", (req,res)=>res.json(data.security));
router.get("/logs", (req,res)=>res.json(data.logs));

router.post("/toggle", (req,res)=>{
  const student = data.students.find(s=>s.id===req.body.id);
  if (student) student.active = !student.active;
  res.json(student);
});

module.exports = router;
