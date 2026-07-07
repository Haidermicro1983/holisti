const express = require("express");
const router = express.Router();
const multer = require("multer");
const pdf = require("pdf-parse");
const parseLabs = require("../parsers");

const { db } = require("../firebaseAdmin");

const upload = multer({ storage: multer.memoryStorage() });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const pdfData = await pdf(req.file.buffer);
    const labs = parseLabs(pdfData.text);

    const batch = db.batch();

    const results = labs.map((lab) => {
      const ref = db.collection("labs").doc();
      batch.set(ref, {
        ...lab,
        createdAt: new Date(),
      });
      return { id: ref.id, ...lab };
    });

    await batch.commit();

    res.json({
      success: true,
      count: results.length,
      labs: results,
    });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: "Upload failed" });
  }
});

module.exports = router;


