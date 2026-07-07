import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { panels } from "./data/panels";
import { tests } from "./data/tests";
import { addToCart } from "../utils/cart";

export default function PanelDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const panel = panels.find((p) => p.id === id);

  const [openTests, setOpenTests] = useState({});

  // -----------------------------
  // SAFE DATA BUILD
  // -----------------------------
  const panelTests = useMemo(() => {
    if (!panel) return [];
    return tests.filter((t) => panel.tests.includes(t.id));
  }, [panel]);

  const biomarkers = useMemo(() => {
    const all = panelTests.flatMap((test) =>
      (test.biomarkers || []).map((b) =>
        typeof b === "string" ? b : b.name
      )
    );
    return [...new Set(all)];
  }, [panelTests]);

  const groupedTests = useMemo(() => {
    return panelTests.reduce((acc, test) => {
      const group = test.category || "General";
      if (!acc[group]) acc[group] = [];
      acc[group].push(test);
      return acc;
    }, {});
  }, [panelTests]);

  const totalTests = panelTests.length;
  const totalBiomarkers = biomarkers.length;

  // -----------------------------
  // MOCK CLINICAL RISK ENGINE
  // -----------------------------
  const getRiskLevel = (name = "") => {
    const n = name.toLowerCase();

    if (n.includes("glucose") || n.includes("a1c") || n.includes("crp"))
      return "high";

    if (n.includes("testosterone") || n.includes("estrogen") || n.includes("cholesterol"))
      return "medium";

    return "normal";
  };

  const riskColor = (level) => {
    if (level === "high") return "text-red-600 bg-red-50";
    if (level === "medium") return "text-yellow-600 bg-yellow-50";
    return "text-green-600 bg-green-50";
  };

  // -----------------------------
  // ACTIONS
  // -----------------------------
  const handleAddToCart = () => {
    if (!panel) return;

    addToCart({
      id: panel.id,
      name: panel.name,
      price: panel.price,
      type: "panel",
    });
  };

  const toggleTest = (id) => {
    setOpenTests((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // -----------------------------
  // GUARD CLAUSE
  // -----------------------------
  if (!panel) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20">
        <h1 className="text-2xl font-bold">Panel not found</h1>
        <button
          onClick={() => navigate("/")}
          className="mt-4 text-green-600 underline"
        >
          Go back home
        </button>
      </div>
    );
  }

  const otherPanels = panels
    .filter((p) => p.id !== panel.id)
    .slice(0, 2);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      {/* HERO */}
      <div className="bg-white rounded-2xl shadow-sm border p-8">
        <h1 className="text-4xl font-bold">{panel.name}</h1>

        <p className="text-gray-600 mt-3">
          {panel.description}
        </p>

        <div className="mt-6 text-4xl font-bold text-green-600">
          ${panel.price}
        </div>

        <div className="grid md:grid-cols-4 gap-4 mt-8">

          <div className="bg-green-50 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold">{totalTests}</div>
            <div className="text-sm text-gray-600">Tests</div>
          </div>

          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold">{totalBiomarkers}</div>
            <div className="text-sm text-gray-600">Biomarkers</div>
          </div>

          <div className="bg-purple-50 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold">2–5</div>
            <div className="text-sm text-gray-600">Days</div>
          </div>

          <div className="bg-yellow-50 rounded-xl p-4 text-center">
            <div className="text-3xl font-bold">Blood</div>
            <div className="text-sm text-gray-600">Specimen</div>
          </div>

        </div>
      </div>

      {/* WHAT'S INCLUDED */}
      <div className="bg-white border rounded-xl p-6 mt-8">
        <h2 className="text-2xl font-bold mb-2">What’s Included</h2>
        <p className="text-gray-700">
          {totalTests} tests measuring {totalBiomarkers} biomarkers for metabolic,
          hormonal, inflammatory, and nutritional health.
        </p>
      </div>

      {/* AI CLINICAL BREAKDOWN */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 mt-8">
        <h2 className="text-2xl font-bold text-green-700 mb-3">
          AI Clinical Breakdown
        </h2>

        <div className="space-y-2 text-gray-700">
          <p>
            • This panel evaluates core metabolic and hormonal pathways.
          </p>
          <p>
            • Helps detect early dysfunction before symptoms appear.
          </p>
          <p>
            • Useful for longevity, performance, and preventative care.
          </p>
        </div>
      </div>

      {/* TESTS (PRO COLLAPSIBLE) */}
      <div className="bg-white border rounded-xl p-6 mt-8">
        <h2 className="text-2xl font-bold mb-4">
          Tests Included ({totalTests})
        </h2>

        {Object.entries(groupedTests).map(([category, items]) => (
          <div key={category} className="mb-6">
            <h3 className="text-lg font-semibold text-green-700 mb-3">
              {category}
            </h3>

            <div className="space-y-3">
              {items.map((test) => {
                const risk = getRiskLevel(test.name);

                return (
                  <div
                    key={test.id}
                    className="border rounded-xl p-4"
                  >
                    <button
                      onClick={() => toggleTest(test.id)}
                      className="w-full flex justify-between items-center"
                    >
                      <span className="font-semibold">{test.name}</span>
                      <span className={`text-xs px-2 py-1 rounded ${riskColor(risk)}`}>
                        {risk.toUpperCase()}
                      </span>
                    </button>

                    {openTests[test.id] && (
                      <div className="mt-3 text-sm text-gray-600">
                        <p>{test.description}</p>

                        <button
                          onClick={() => navigate(`/test/${test.id}`)}
                          className="mt-3 text-green-600"
                        >
                          View Full Analysis →
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* BIOMARKERS */}
      <div className="bg-white border rounded-xl p-6 mt-8">
        <h2 className="text-2xl font-bold mb-4">
          Biomarkers ({totalBiomarkers})
        </h2>

        <div className="flex flex-wrap gap-2">
          {biomarkers.map((b) => {
            const level = getRiskLevel(b);

            return (
              <span
                key={b}
                className={`px-3 py-1 rounded-full text-sm ${riskColor(level)}`}
              >
                {b}
              </span>
            );
          })}
        </div>
      </div>

      {/* UPSELL COMPARISON */}
      <div className="bg-white border rounded-xl p-6 mt-8">
        <h2 className="text-2xl font-bold mb-4">
          Compare Similar Panels
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          {otherPanels.map((p) => (
            <div key={p.id} className="border rounded-xl p-4">
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-sm text-gray-600 mt-2">
                ${p.price}
              </p>

              <button
                onClick={() => navigate(`/panel/${p.id}`)}
                className="mt-3 text-green-600 text-sm"
              >
                View Panel →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-10 flex flex-wrap gap-4">
        <button
          onClick={() => navigate(-1)}
          className="border px-6 py-3 rounded-lg"
        >
          Back
        </button>

        <button
          onClick={() => {
            handleAddToCart();
            navigate("/cart");
          }}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Add To Cart
        </button>

        <button
          onClick={() => {
            handleAddToCart();
            navigate("/checkout");
          }}
          className="bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Buy Now
        </button>
      </div>

    </div>
  );
}