const express = require("express");
const QRCode = require("qrcode");
const router = express.Router();

router.post("/generate", async (req, res) => {
  const qrText = `USER-${req.body.userId}-${Date.now()}`;
  const qrImage = await QRCode.toDataURL(qrText);
  res.json({ qrImage });
});

module.exports = router;
