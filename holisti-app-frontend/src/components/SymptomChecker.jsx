import { useState } from "react";
import { panels } from "./data/panels";

export default function SymptomChecker({ onResults }) {
  const [symptoms, setSymptoms] = useState("");

  const handleCheck = () => {
    const input = symptoms.toLowerCase();

    const matchedPanels = panels.filter((panel) =>
      panel.name.toLowerCase().includes(input) ||
      panel.tests.some((t) => t.toLowerCase().includes(input))
    );

    const recommendedTests = [
      ...new Set(matchedPanels.flatMap((p) => p.tests))
    ];

    onResults({
      recommendedPanels: matchedPanels.map(p => p.name),
      recommendedTests,
      urgency:
        input.includes("chest") || input.includes("pain")
          ? "HIGH"
          : "STANDARD",
    });
  };

  return (
    <div className="p-4 border rounded-xl bg-white">
      <input
        className="w-full border p-2 rounded"
        placeholder="Enter symptoms (fatigue, chest pain, etc)"
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
      />

      <button
        onClick={handleCheck}
        className="mt-3 bg-green-600 text-white px-4 py-2 rounded"
      >
        Analyze Symptoms
      </button>
    </div>
  );
}