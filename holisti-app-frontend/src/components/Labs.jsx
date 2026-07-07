import { Link, useNavigate } from "react-router-dom";
import { panels } from "../components/data/panels";
import { tests } from "../components/data/tests";
import heroImage from "../assets/forest-walk.jpg";
import { useState } from "react";
import { addToCart } from "../utils/cart";

export default function Labs() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");

  // 🔍 Filter tests
  const filteredTests = tests.filter((t) =>
    t.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-green-50 min-h-screen">

      {/* 🌿 HERO */}
      <div
        className="relative h-[400px] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>

        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Take Control of Your Health
          </h1>

          <p className="text-lg mb-6">
            Personalized lab testing for a healthier you 🌿
          </p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate("/panels")}
              className="bg-green-600 px-6 py-3 rounded-lg"
            >
              Browse Panels
            </button>

            <button
              onClick={() => navigate("/labs-near-me")}
              className="bg-white text-green-700 px-6 py-3 rounded-lg"
            >
              Find Lab Near Me
            </button>
          </div>
        </div>
      </div>

      {/* 🧪 CONTENT */}
      <div className="py-16 px-6 max-w-6xl mx-auto">

        {/* SEARCH */}
        <div className="mb-10 text-center">
          <input
            type="text"
            placeholder="Search tests..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-4 py-3 w-full md:w-1/2 border rounded-xl"
          />
        </div>

        {/* PANELS */}
        <h2 className="text-2xl font-bold mb-6">Popular Panels</h2>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {panels.map((p) => (
            <Link to={`/panel/${p.id}`} key={p.id}>
              <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                <h3 className="font-semibold">{p.name}</h3>
                <p className="text-gray-600 text-sm mb-2">
                  {p.description}
                </p>
                <p className="text-green-600 font-bold">
                  ${p.price}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* TESTS */}
        <h2 className="text-2xl font-bold mb-6">All Tests</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {filteredTests.map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="font-semibold">{t.name}</h3>

              <p className="text-gray-600 text-sm mt-2 mb-3">
                {t.description}
              </p>

              <p className="font-bold mb-4">${t.price}</p>

              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/test/${t.id}`)}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg"
                >
                  View Test
                </button>

                <button
                  onClick={() => {
                    addToCart(t);
                    navigate("/cart");
                  }}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredTests.length === 0 && (
          <p className="text-center text-gray-500 mt-6">
            No tests found
          </p>
        )}
      </div>
    </div>
  );
}