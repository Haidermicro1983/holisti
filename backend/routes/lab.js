const express = require("express");
const router = express.Router();
const multer = require("multer");
const pdfParse = require("pdf-parse");
const Papa = require("papaparse");
const fs = require("fs");

const { admin, db } = require("../firebaseAdmin");
const auth = require("../middleware/auth");

const upload = multer({ dest: "uploads/" });

// -----------------------------
// HOLISTIC MARKERS
// -----------------------------
const holisticMarkers = {
  "Vitamins & Minerals": ["Vitamin D", "Vitamin B12", "Magnesium", "Zinc", "Iron"],
  "Hormones": ["TSH", "T3", "T4", "Cortisol"],
  "Inflammation": ["CRP", "IL-6"],
  "Gut Health": ["Lactobacillus", "Bifidobacterium"],
  "Detox & Metabolic": ["ALT", "AST"],
};

const allMarkers = Object.values(holisticMarkers).flat();

// =====================================================
// UPLOAD LAB FILE
// =====================================================
router.post("/upload", auth, upload.single("file"), async (req, res) => {
  try {
    const { labName } = req.body;
    const uid = req.user.id;

    const fileBuffer = fs.readFileSync(req.file.path);

    let results = [];

    if (req.file.mimetype === "application/pdf") {
      const parsed = await pdfParse(fileBuffer);
      results = parseLabText(parsed.text);
    }

    if (req.file.mimetype === "text/csv") {
      const fileData = fileBuffer.toString("utf8");
      const parsed = Papa.parse(fileData, { header: true });

      results = parsed.data
        .map((r) => ({
          testName: r["Test Name"] || r.testName,
          value: r["Value"] || r.value,
          unit: r["Unit"] || r.unit || "",
        }))
        .filter((r) =>
          allMarkers.some((m) => r.testName?.includes(m))
        );
    }

    const saved = [];

    for (let r of results) {
      const doc = await db.collection("labResults").add({
        uid,
        labName,
        testName: r.testName,
        value: parseFloat(r.value) || 0,
        unit: r.unit || "",
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      saved.push({ id: doc.id, ...r });
    }

    fs.unlinkSync(req.file.path);

    res.json({
      message: "Lab uploaded successfully",
      results: saved,
    });
  } catch (err) {
    console.error("Lab upload error:", err);
    res.status(500).json({ error: err.message });
  }
});

// =====================================================
// GET USER LABS
// =====================================================
router.get("/", auth, async (req, res) => {
  try {
    const uid = req.user.id;

    const snap = await db
      .collection("labResults")
      .where("uid", "==", uid)
      .get();

    const labs = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.json(labs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch labs" });
  }
});

// =====================================================
// PARSER
// =====================================================
function parseLabText(text) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);

  const results = [];
  const regex = /^(.+?)\s+([0-9.]+)\s*([a-zA-Z\/%]*)/;

  for (let line of lines) {
    const match = line.match(regex);

    if (match) {
      const testName = match[1];

      if (allMarkers.some((m) => testName.includes(m))) {
        results.push({
          testName,
          value: parseFloat(match[2]),
          unit: match[3] || "",
        });
      }
    }
  }

  return results;
}

module.exports = router;