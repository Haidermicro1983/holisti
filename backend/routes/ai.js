const express = require("express");
const OpenAI = require("openai");

require("dotenv").config();

const router = express.Router();

// -----------------------------
// SAFE INIT (NO CRASH)
// -----------------------------
if (!process.env.OPENAI_API_KEY) {
  console.warn("⚠️ OPENAI_API_KEY missing - AI routes disabled");
}

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

// -----------------------------
// SAFE PARSER
// -----------------------------
function safeParse(text) {
  if (!text || typeof text !== "string") return null;

  try {
    return JSON.parse(text);
  } catch {}

  const match = text.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
  if (!match) return null;

  try {
    return JSON.parse(match[0]);
  } catch {
    return null;
  }
}

// -----------------------------
// AI CALL WRAPPER (SAFE + FALLBACK)
// -----------------------------
async function callAI(messages) {
  if (!client) throw new Error("OpenAI not configured");

  try {
    return await client.chat.completions.create({
      model: "gpt-4o-mini", // safer default
      messages,
      temperature: 0.3,
    });
  } catch (err) {
    console.error("OpenAI error:", err.message);

    // fallback (only if available)
    return await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      temperature: 0.3,
    });
  }
}

// =====================================================
// 🧪 1. RECOMMEND TESTS
// =====================================================
router.post("/recommend-tests", async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms) {
      return res.status(400).json({ error: "Symptoms required" });
    }

    const response = await callAI([
      {
        role: "system",
        content: "Return ONLY valid JSON. No explanations.",
      },
      {
        role: "user",
        content: `
Return STRICT JSON:

[
  {
    "test": "string",
    "reason": "string",
    "priority": "high | medium | low",
    "upsell": []
  }
]

Symptoms:
${symptoms}
        `,
      },
    ]);

    const parsed = safeParse(response?.choices?.[0]?.message?.content);

    res.json({
      recommendations: Array.isArray(parsed) ? parsed : [],
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "AI failed" });
  }
});

// =====================================================
// 🧠 2. ANALYZE LABS
// =====================================================
router.post("/analyze-labs", async (req, res) => {
  try {
    const { labs } = req.body;

    if (!Array.isArray(labs)) {
      return res.status(400).json({ error: "Labs array required" });
    }

    const response = await callAI([
      {
        role: "system",
        content: "Return ONLY JSON. No markdown.",
      },
      {
        role: "user",
        content: `
Return STRICT JSON:

{
  "insights": [],
  "actions": [],
  "riskLevel": "low | medium | high"
}

Labs:
${JSON.stringify(labs, null, 2)}
        `,
      },
    ]);

    const parsed = safeParse(response?.choices?.[0]?.message?.content);

    res.json(
      parsed || {
        insights: [],
        actions: [],
        riskLevel: "low",
      }
    );
  } catch (err) {
    res.status(500).json({ error: "AI analysis failed" });
  }
});

// =====================================================
// ⚡ 3. FOLLOW-UP
// =====================================================
router.post("/follow-up", async (req, res) => {
  try {
    const { lastLabsDate, labs } = req.body;

    const response = await callAI([
      {
        role: "system",
        content: "Return ONLY JSON output.",
      },
      {
        role: "user",
        content: `
Return STRICT JSON:

{
  "due": true,
  "message": "",
  "recommendedTests": []
}

Last lab date: ${lastLabsDate || "unknown"}
Labs: ${JSON.stringify(labs || [])}
        `,
      },
    ]);

    const parsed = safeParse(response?.choices?.[0]?.message?.content);

    res.json(parsed || { due: false });
  } catch (err) {
    res.status(500).json({ error: "Follow-up failed" });
  }
});

module.exports = router;