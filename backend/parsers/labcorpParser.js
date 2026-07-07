const labMap = require("./labMap")

module.exports = function parseLabcorp(text) {
  const lines = text.split("\n").map(l => l.trim())
  const results = []

  for (const lab of labMap) {
    for (const key of lab.keys) {
      const line = lines.find(l =>
        l.toUpperCase().includes(key)
      )
      if (!line) continue

      const match = line.match(/([\d.]+)\s*(ng\/dL|pg\/mL|mIU\/L|mg\/dL|ng\/mL|uIU\/mL)?/i)

      if (match) {
        results.push({
          marker: lab.name,
          value: match[1],
          unit: match[2] || "",
          category: lab.category,
          source: "Labcorp",
        })
      }
    }
  }

  return results
}
