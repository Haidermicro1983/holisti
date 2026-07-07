const LAB_MAP = [
  // Hormones
  { key: "TESTOSTERONE", marker: "Testosterone", category: "Hormones" },
  { key: "ESTRADIOL", marker: "Estradiol", category: "Hormones" },
  { key: "PROGESTERONE", marker: "Progesterone", category: "Hormones" },
  { key: "TSH", marker: "TSH", category: "Thyroid" },
  { key: "T4", marker: "Free T4", category: "Thyroid" },
  { key: "T3", marker: "Free T3", category: "Thyroid" },

  // Weight Loss / Metabolic
  { key: "GLUCOSE", marker: "Glucose", category: "Metabolic" },
  { key: "HEMOGLOBIN A1C", marker: "HbA1c", category: "Metabolic" },
  { key: "INSULIN", marker: "Insulin", category: "Metabolic" },

  // Functional
  { key: "VITAMIN D", marker: "Vitamin D", category: "Vitamins" },
  { key: "FERRITIN", marker: "Ferritin", category: "Iron" },
  { key: "CORTISOL", marker: "Cortisol", category: "Stress" },
]

module.exports = function parseHolisticLabs(text) {
  const lines = text.split("\n").map(l => l.trim())
  const results = []

  for (const lab of LAB_MAP) {
    const line = lines.find(l => l.includes(lab.key))
    if (!line) continue

    const match = line.match(/([\d.]+)\s*(ng\/dL|pg\/mL|mIU\/L|mg\/dL|ng\/mL)?/)

    if (match) {
      results.push({
        marker: lab.marker,
        value: match[1],
        unit: match[2] || "",
        category: lab.category,
      })
    }
  }

  return results
}
