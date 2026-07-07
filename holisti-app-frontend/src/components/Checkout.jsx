import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { PayPalButtons } from "@paypal/react-paypal-js";
import { useNavigate } from "react-router-dom";

import { getCart, clearCart, removeFromCart } from "../utils/cart";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  useEffect(() => {
    const syncCart = () => setCart(getCart());
    window.addEventListener("storage", syncCart);
    return () => window.removeEventListener("storage", syncCart);
  }, []);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1),
    0
  );

  /* -----------------------------
     CREATE ORDER
  ----------------------------- */
  const createOrder = useCallback(async () => {
    const res = await axios.post(
      "http://localhost:5000/api/paypal/create-order",
      { cart }
    );

    return res.data.orderID || res.data.orderId;
  }, [cart]);

  /* -----------------------------
     SUCCESS FLOW (UPDATED)
  ----------------------------- */
  const onApprove = async (data) => {
    try {
      // 1. Capture payment
      await axios.post(
        "http://localhost:5000/api/paypal/capture-order",
        { orderID: data.orderID }
      );

      // 2. Save order
      const orderRef = await addDoc(
        collection(db, "orders"),
        {
          userId: user?.uid || null,
          email: user?.email || null,
          orderID: data.orderID,
          items: cart,
          total,
          status: "paid",
          createdAt: serverTimestamp(),
        }
      );

      // 3. Email receipt
      await fetch("http://localhost:5000/api/paypal-success", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.uid,
          email: user?.email,
          name: user?.displayName,
          items: cart,
          total,
          orderID: data.orderID,
        }),
      });

      // 4. Clear cart
      clearCart();
      setCart([]);

      // 5. 🔥 IMPORTANT: continue funnel
      navigate("/labs-near-me", {
        state: {
          orderID: data.orderID,
          orderRef: orderRef.id,
          items: cart,
          total,
        },
      });

    } catch (err) {
      console.error(err);
      alert("Payment failed. Please try again.");
    }
  };

  const handleRemove = (id) => {
    removeFromCart(id);
    setCart(getCart());
  };

  const handleClear = () => {
    clearCart();
    setCart([]);
  };

  if (!user) {
    return (
      <div className="p-10 text-center">
        Please log in to continue checkout.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      {cart.length === 0 && (
        <div className="border rounded-lg p-6 text-center">
          <p className="text-gray-500">Your cart is empty.</p>
        </div>
      )}

      {cart.map((item) => (
        <div
          key={item.id}
          className="border rounded-lg p-4 mb-3 flex justify-between"
        >
          <div>
            <h3 className="font-semibold">{item.name}</h3>
            <p className="text-gray-600">${item.price}</p>
          </div>

          <button
            onClick={() => handleRemove(item.id)}
            className="text-red-500"
          >
            Remove
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <div className="mt-6 border-t pt-4">
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleClear}
            className="mt-4 bg-gray-800 text-white px-4 py-2 rounded"
          >
            Clear Cart
          </button>

          <div className="mt-8">
            <PayPalButtons
              forceReRender={[total]}
              createOrder={createOrder}
              onApprove={onApprove}
            />
          </div>
        </>
      )}
    </div>
  );
}