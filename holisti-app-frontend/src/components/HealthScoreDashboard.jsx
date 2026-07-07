import { useMemo } from "react";

export default function HealthScoreDashboard({ results, panels }) {
  // -----------------------------
  // MOCK AI SCORE ENGINE
  // (replace later with backend AI)
  // -----------------------------
  const scoreData = useMemo(() => {
    if (!results?.recommendedTests?.length) {
      return {
        score: 82,
        label: "Baseline Healthy Range",
        risk: "low",
        breakdown: {
          inflammation: 20,
          hormones: 15,
          metabolic: 25,
          immune: 22,
        },
      };
    }

    const testCount = results.recommendedTests.length;

    const score = Math.max(35, 100 - testCount * 6);

    return {
      score,
      risk:
        score > 80 ? "low" :
        score > 60 ? "moderate" : "high",

      label:
        score > 80
          ? "Optimized Health Range"
          : score > 60
          ? "Early Imbalance Detected"
          : "High Risk Pattern Detected",

      breakdown: {
        inflammation: Math.min(100, testCount * 10 + 10),
        hormones: Math.min(100, testCount * 8 + 5),
        metabolic: Math.min(100, testCount * 12 + 8),
        immune: Math.min(100, testCount * 9 + 6),
      },
    };
  }, [results]);

  // -----------------------------
  // PANEL RECOMMENDATIONS
  // -----------------------------
  const recommendedPanels = useMemo(() => {
    if (!panels) return [];

    const keywords = (results?.recommendedTests || [])
      .join(" ")
      .toLowerCase();

    return panels
      .filter((p) => {
        const text =
          `${p.name} ${p.description} ${p.category}`.toLowerCase();

        return (
          text.includes("allergy") ||
          text.includes("hormone") ||
          text.includes("thyroid") ||
          text.includes("metabolic") ||
          text.includes("cardio") ||
          text.includes("longevity") ||
          text.includes("functional") ||
          keywords.includes(p.category?.toLowerCase())
        );
      })
      .slice(0, 4);
  }, [results, panels]);

  // -----------------------------
  // UI
  // -----------------------------
  return (
    <div className="bg-white border rounded-2xl p-6 shadow-md">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">
          AI Health Score
        </h2>

        <span className={`
          px-3 py-1 rounded-full text-sm font-medium
          ${scoreData.risk === "low"
            ? "bg-green-100 text-green-700"
            : scoreData.risk === "moderate"
            ? "bg-yellow-100 text-yellow-700"
            : "bg-red-100 text-red-700"}
        `}>
          {scoreData.risk.toUpperCase()}
        </span>
      </div>

      {/* SCORE */}
      <div className="mt-4">
        <div className="text-5xl font-bold text-green-600">
          {scoreData.score}
        </div>

        <p className="text-gray-600 mt-1">
          {scoreData.label}
        </p>
      </div>

      {/* SYSTEM BREAKDOWN */}
      <div className="mt-6 grid grid-cols-2 gap-3 text-sm">

        <div>
          <p className="font-semibold">Inflammation</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
            <div
              className="bg-red-500 h-2 rounded-full"
              style={{ width: `${scoreData.breakdown.inflammation}%` }}
            />
          </div>
        </div>

        <div>
          <p className="font-semibold">Hormones</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
            <div
              className="bg-purple-500 h-2 rounded-full"
              style={{ width: `${scoreData.breakdown.hormones}%` }}
            />
          </div>
        </div>

        <div>
          <p className="font-semibold">Metabolic</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
            <div
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: `${scoreData.breakdown.metabolic}%` }}
            />
          </div>
        </div>

        <div>
          <p className="font-semibold">Immune</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{ width: `${scoreData.breakdown.immune}%` }}
            />
          </div>
        </div>

      </div>

      {/* RECOMMENDED PANELS */}
      <div className="mt-6">
        <h3 className="font-semibold mb-3">
          Recommended Panels
        </h3>

        <div className="grid gap-2">
          {recommendedPanels.map((p) => (
            <div
              key={p.id}
              className="flex justify-between items-center border rounded-lg p-3"
            >
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-xs text-gray-500">
                  {p.category}
                </p>
              </div>

              <span className="text-green-600 font-semibold">
                ${p.price}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}