const express = require("express");
const router = express.Router();

const {
  sendReceiptEmail,
} = require("../services/emailService");

router.post("/", async (req, res) => {
  try {
    const {
      email,
      name,
      items,
      total,
    } = req.body;

    await sendReceiptEmail({
      email,
      name,
      items,
      total,
    });

    res.json({
      success: true,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
    });
  }
});

module.exports = router;