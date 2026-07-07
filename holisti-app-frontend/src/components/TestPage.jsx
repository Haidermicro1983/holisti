import { useParams, useNavigate } from "react-router-dom";
import { tests } from "./data/tests";
import { addToCart } from "../utils/cart";

export default function TestPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const test = tests.find((t) => t.id === id);

  if (!test) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20">
        <h1 className="text-2xl font-bold">Test not found</h1>
        <button
          onClick={() => navigate("/")}
          className="mt-4 text-green-600 underline"
        >
          Go back home
        </button>
      </div>
    );
  }

  const biomarkerCount = test.biomarkers?.length || 0;

  const categoryInsights = {
    Allergy:
      "Evaluates immune sensitization and identifies potential allergy triggers.",
    Autoimmune:
      "Helps assess immune system activity and autoimmune disease markers.",
    "Heart Health":
      "Evaluates cardiovascular risk factors and heart health biomarkers.",
    "Diabetes & Metabolic":
      "Assesses blood sugar regulation, insulin function, and metabolic health.",
    Hormones:
      "Evaluates hormone balance and endocrine system function.",
    Thyroid:
      "Measures thyroid hormone production and thyroid autoimmunity.",
    "Gut Health":
      "Provides insights into digestive health, inflammation, and microbiome balance.",
    "Kidney Health":
      "Assesses kidney filtration, protein loss, and renal function.",
    "Liver Health":
      "Evaluates liver enzymes and liver metabolic function.",
    "Vitamins & Nutrition":
      "Identifies nutrient deficiencies and nutritional status.",
    Inflammation:
      "Measures inflammatory biomarkers associated with chronic disease risk.",
    "Infectious Disease":
      "Detects evidence of infection, immunity, or pathogen exposure.",
    "STD Testing":
      "Screens for sexually transmitted infections and exposure.",
    "Cancer Screening":
      "Measures biomarkers used for cancer risk assessment and monitoring.",
    "Performance & Longevity":
      "Optimizes healthspan, recovery, performance, and preventative wellness.",
    "Heavy Metals":
      "Evaluates toxic heavy metal exposure and accumulation.",
    Toxicology:
      "Screens for medications, alcohol markers, and toxic exposures.",
    "Men's Health":
      "Focuses on male hormone health, prostate health, and longevity.",
    "Women's Health":
      "Focuses on female hormone balance and reproductive wellness.",
    Fertility:
      "Evaluates reproductive hormones and fertility-related biomarkers.",
    "General Health":
      "Provides a broad overview of overall health and wellness."
  };

  const aiSummary =
    categoryInsights[test.category] ||
    "Provides preventative health insights.";

  const handleAddToCart = () => {
    addToCart({
      id: test.id,
      name: test.name,
      price: test.price,
      type: "test",
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">

      {/* HERO */}
      <div className="bg-white border rounded-2xl p-8 shadow-sm">
        <h1 className="text-4xl font-bold">{test.name}</h1>

        <p className="text-gray-600 mt-3">{test.description}</p>

        <div className="grid md:grid-cols-4 gap-6 mt-6">
          <div>
            <div className="text-3xl font-bold text-green-600">
              ${test.price}
            </div>
            <div className="text-sm text-gray-500">Price</div>
          </div>

          <div>
            <div className="text-3xl font-bold text-blue-600">
              {biomarkerCount}
            </div>
            <div className="text-sm text-gray-500">Biomarkers</div>
          </div>

          <div>
            <div className="text-lg font-semibold">{test.category}</div>
            <div className="text-sm text-gray-500">Category</div>
          </div>

          <div>
            <div className="text-lg font-semibold">
              {test.subcategory || "General"}
            </div>
            <div className="text-sm text-gray-500">Subcategory</div>
          </div>
        </div>
      </div>

      {/* AI */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 mt-6">
        <h2 className="text-xl font-bold text-green-700 mb-2">
          AI Interpretation
        </h2>
        <p className="text-gray-700">{aiSummary}</p>
      </div>

      {/* DETAILS */}
      <div className="bg-white border rounded-xl p-6 mt-6">
        <h2 className="text-xl font-bold mb-4">Test Details</h2>

        <div className="grid md:grid-cols-4 gap-6">
          <div>
            <p className="font-semibold">Category</p>
            <p className="text-gray-600">{test.category}</p>
          </div>

          <div>
            <p className="font-semibold">Subcategory</p>
            <p className="text-gray-600">{test.subcategory || "General"}</p>
          </div>

          <div>
            <p className="font-semibold">Specimen</p>
            <p className="text-gray-600">{test.specimen || "Blood"}</p>
          </div>

          <div>
            <p className="font-semibold">Turnaround Time</p>
            <p className="text-gray-600">
              {test.turnaroundTime || "2-5 Business Days"}
            </p>
          </div>
        </div>
      </div>

      {/* BIOMARKERS */}
      <div className="bg-white border rounded-xl p-6 mt-6">
        <h2 className="text-xl font-bold mb-4">Biomarkers</h2>

        <div className="space-y-3">
          {test.biomarkers?.map((b) => {
            const name = typeof b === "string" ? b : b.name;
            const desc = typeof b === "string" ? "" : b.description;

            return (
              <div key={name} className="border rounded-lg p-4">
                <div className="font-semibold">{name}</div>
                <p className="mt-2 text-sm text-gray-600">
                  {desc || "No description available."}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Symptoms */}
      {test.symptoms?.length > 0 && (
        <div className="bg-white border rounded-xl p-6 mt-6">
          <h2 className="text-xl font-bold mb-4">Common Symptoms</h2>

          <div className="flex flex-wrap gap-2">
            {test.symptoms.map((symptom) => (
              <span
                key={symptom}
                className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
              >
                {symptom}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Recommended */}
      {test.recommendedFor?.length > 0 && (
        <div className="bg-white border rounded-xl p-6 mt-6">
          <h2 className="text-xl font-bold mb-4">Recommended For</h2>

          <ul className="list-disc ml-6 space-y-2">
            {test.recommendedFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Interpretation */}
      {test.interpretation && (
        <div className="bg-white border rounded-xl p-6 mt-6">
          <h2 className="text-xl font-bold mb-4">Interpretation Guide</h2>

          <div className="space-y-4">
            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-semibold text-green-700">Low / Normal</h3>
              <p>{test.interpretation.low}</p>
            </div>

            <div className="border-l-4 border-yellow-500 pl-4">
              <h3 className="font-semibold text-yellow-700">Moderate</h3>
              <p>{test.interpretation.moderate}</p>
            </div>

            <div className="border-l-4 border-red-500 pl-4">
              <h3 className="font-semibold text-red-700">High</h3>
              <p>{test.interpretation.high}</p>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="mt-10 flex gap-4">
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