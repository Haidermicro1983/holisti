const parseQuest = require("./questParser")
const parseLabcorp = require("./labcorpParser")

module.exports = function parseLabs(text) {
  const upper = text.toUpperCase()

  if (upper.includes("QUEST DIAGNOSTICS")) {
    return parseQuest(text)
  }

  if (upper.includes("LABCORP")) {
    return parseLabcorp(text)
  }

  return []
}
