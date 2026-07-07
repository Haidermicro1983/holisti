// src/components/Panels.jsx

import React from "react";
import { useNavigate } from "react-router-dom";
import { panels } from "./data/panels";
import { addToCart } from "../utils/cart";

export default function Panels() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Lab Panels
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {panels.map((panel) => (
          <div
            key={panel.id}
            className="bg-white rounded-xl shadow p-5 border"
          >
            <h2 className="text-xl font-semibold mb-2">
              {panel.name}
            </h2>

            <p className="text-gray-600 text-sm mb-4">
              {panel.description}
            </p>

            <div className="text-2xl font-bold mb-4">
              ${panel.price}
            </div>

            <div className="flex gap-2">
              {/* Uses navigate */}
              <button
                onClick={() => navigate(`/panel/${panel.id}`)}
                className="flex-1 border border-gray-300 py-2 rounded-xl"
              >
                View Panel
              </button>

              <button
                onClick={() =>
                  addToCart({
                    id: panel.id,
                    name: panel.name,
                    price: panel.price,
                    type: "panel",
                  })
                }
                className="flex-1 bg-green-600 text-white py-2 rounded-xl"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}