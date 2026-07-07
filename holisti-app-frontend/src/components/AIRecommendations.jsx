import { useState } from "react";

export default function AIRecommendations() {
  const [symptoms, setSymptoms] = useState("");
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(false);

  const getRecommendations = async () => {
    if (!symptoms.trim()) {
      alert("Please enter symptoms");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/ai/recommend-tests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ symptoms }),
      });

      const data = await res.json();

      if (data.tests) {
        setTests(data.tests);
      } else {
        setTests([]);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to get recommendations");
    }

    setLoading(false);
  };

  const addToCart = (test) => {
    console.log("Add to cart:", test);
    // 👉 Later: connect this to your Labs/cart system
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md border">
      <h2 className="text-xl font-semibold mb-4">
        AI Test Recommendations
      </h2>

      {/* Input */}
      <textarea
        className="w-full border p-3 rounded-lg mb-4"
        rows="3"
        placeholder="Enter symptoms (e.g. fatigue, low energy, weight gain...)"
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
      />

      {/* Button */}
      <button
        onClick={getRecommendations}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
      >
        {loading ? "Analyzing..." : "Get Recommendations"}
      </button>

      {/* Results */}
      {tests.length > 0 && (
        <div className="mt-6">
          <h3 className="font-semibold mb-3">Recommended Tests</h3>

          <ul className="space-y-2">
            {tests.map((test, index) => (
              <li
                key={index}
                className="p-3 border rounded-lg flex justify-between items-center"
              >
                <span>{test}</span>

                <button
                  onClick={() => addToCart(test)}
                  className="text-green-600 hover:text-green-800"
                >
                  + Add
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Empty state */}
      {!loading && tests.length === 0 && (
        <p className="text-gray-500 mt-4 text-sm">
          Enter symptoms to get personalized test recommendations.
        </p>
      )}

      {/* Disclaimer */}
      <p className="text-xs text-gray-400 mt-6">
        This is not medical advice. Consult a healthcare professional.
      </p>
    </div>
  );
}