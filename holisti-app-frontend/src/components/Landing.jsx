import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ShieldCheck, Clock, Truck } from "lucide-react";

import { panels } from "./data/panels";
import { tests } from "./data/tests";
import SymptomChecker from "./SymptomChecker";
import { addToCart } from "../utils/cart";
import HealthScoreDashboard from "./HealthScoreDashboard";

export default function Landing() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);

  const navigate = useNavigate();

  const searchTerm = query.trim().toLowerCase();

  // -----------------------------
  // 🔥 FEATURED HIGH-VALUE PANELS
  // -----------------------------
  const featuredPanels = useMemo(() => {
    return panels.filter((p) => {
      const text = `${p.name} ${p.description} ${p.category}`.toLowerCase();

      return (
        text.includes("allergy") ||
        text.includes("longevity") ||
        text.includes("functional") ||
        text.includes("early") ||
        text.includes("prevent") ||
        text.includes("cardio") ||
        text.includes("metabolic") ||
        text.includes("hormone")
      );
    });
  }, []);

  // -----------------------------
  // SEARCH FILTERS
  // -----------------------------
  const filteredPanels = panels.filter((panel) =>
    [
      panel.name,
      panel.description,
      panel.category,
      panel.gender,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(searchTerm)
  );

  const filteredTests = tests.filter((test) => {
    const biomarkerText =
      test.biomarkers
        ?.map((b) => `${b.name} ${b.description}`)
        .join(" ") || "";

    return [
      test.name,
      test.description,
      test.category,
      test.subcategory,
      biomarkerText,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(searchTerm);
  });

  const handleAdd = (item) => {
    addToCart(item);
  };

  return (
    <div className="min-h-screen bg-green-50">

      {/* HERO */}
      <div className="max-w-6xl mx-auto px-6 pt-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">
          Functional + Longevity Lab Testing Platform
        </h1>

        <p className="mt-4 text-gray-600 text-lg">
          Early detection. Allergy insights. Hormones. Metabolic health. All without insurance.
        </p>
      </div>

      {/* TRUST */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-center py-10">
        <div>
          <ShieldCheck className="mx-auto text-green-600" size={28} />
          <p className="font-semibold mt-2">Early Detection Focus</p>
        </div>

        <div>
          <Clock className="mx-auto text-green-600" size={28} />
          <p className="font-semibold mt-2">Longevity Optimization</p>
        </div>

        <div>
          <Truck className="mx-auto text-green-600" size={28} />
          <p className="font-semibold mt-2">Quest + LabCorp Network</p>
        </div>
      </div>

      {/* 🔥 FEATURED PANELS (NEW CORE SECTION) */}
      {!query && (
        <div className="max-w-6xl mx-auto px-6 mb-10">

          <h2 className="text-2xl font-bold mb-4">
            High-Impact Health Panels
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            {featuredPanels.slice(0, 6).map((panel) => (
              <div
                key={panel.id}
                className="bg-white p-4 rounded-xl shadow"
              >
                <h3 className="font-semibold">{panel.name}</h3>

                <p className="text-sm text-gray-500 mt-1">
                  {panel.category}
                </p>

                <div className="font-bold text-green-600 mt-2">
                  ${panel.price}
                </div>

                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => navigate(`/panel/${panel.id}`)}
                    className="w-full border py-2 rounded-lg"
                  >
                    View
                  </button>

                  <button
                    onClick={() => handleAdd(panel)}
                    className="w-full bg-green-600 text-white py-2 rounded-lg"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SEARCH */}
      <div className="mt-8 flex justify-center">
        <div className="flex items-center bg-white shadow-md rounded-full px-4 py-3 w-full max-w-xl">
          <Search className="text-gray-400 mr-2" size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search allergy, hormones, longevity, early detection..."
            className="w-full outline-none"
          />
        </div>
      </div>

      {/* SYMPTOM CHECKER */}
      <div className="max-w-6xl mx-auto px-6 pb-10">
        <SymptomChecker onResults={setResults} />

        {results && (
          <div className="mt-6 bg-white border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-3">
              AI Recommended Panels
            </h2>

            <div className="flex flex-wrap gap-2 mb-3">
              {results.recommendedTests?.map((test, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                >
                  {test}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <HealthScoreDashboard
        results={results}
        panels={panels}
      />

      {/* SEARCH RESULTS */}
      {query && (
        <div className="max-w-6xl mx-auto px-6 pb-16">

          <p className="text-gray-600 mb-6">
            Found {filteredPanels.length + filteredTests.length} results
          </p>

          {/* PANELS */}
          {filteredPanels.length > 0 && (
            <div className="grid md:grid-cols-3 gap-4 mb-10">
              {filteredPanels.map((panel) => (
                <div
                  key={panel.id}
                  className="bg-white p-4 rounded-xl shadow"
                >
                  <h3 className="font-semibold">{panel.name}</h3>

                  <p className="text-sm text-gray-500">
                    {panel.category}
                  </p>

                  <div className="font-bold text-green-600 mt-2">
                    ${panel.price}
                  </div>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => navigate(`/panel/${panel.id}`)}
                      className="w-full border py-2 rounded-lg"
                    >
                      View
                    </button>

                    <button
                      onClick={() => handleAdd(panel)}
                      className="w-full bg-green-600 text-white py-2 rounded-lg"
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TESTS */}
          {filteredTests.length > 0 && (
            <div className="grid md:grid-cols-3 gap-4">
              {filteredTests.map((test) => (
                <div
                  key={test.id}
                  className="bg-white p-4 rounded-xl shadow"
                >
                  <h3 className="font-semibold">{test.name}</h3>

                  <p className="text-sm text-gray-500">
                    {test.category}
                  </p>

                  <div className="font-bold text-green-600 mt-2">
                    ${test.price}
                  </div>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => navigate(`/test/${test.id}`)}
                      className="w-full border py-2 rounded-lg"
                    >
                      View
                    </button>

                    <button
                      onClick={() => handleAdd(test)}
                      className="w-full bg-green-600 text-white py-2 rounded-lg"
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* EMPTY STATE */}
          {filteredPanels.length === 0 &&
            filteredTests.length === 0 && (
              <div className="bg-white p-8 text-center rounded-xl">
                <h3 className="text-xl font-semibold">
                  No results found
                </h3>
              </div>
            )}
        </div>
      )}

      {/* CTA */}
      <div className="mt-6 flex gap-4 justify-center flex-wrap pb-12">
        <button
          onClick={() => navigate("/labs")}
          className="bg-green-600 text-white px-6 py-3 rounded-full"
        >
          Browse Tests
        </button>

        <button
          onClick={() => navigate("/labs-near-me")}
          className="border border-green-600 text-green-700 px-6 py-3 rounded-full"
        >
          Find Lab Near Me
        </button>
      </div>

    </div>
  );
}


