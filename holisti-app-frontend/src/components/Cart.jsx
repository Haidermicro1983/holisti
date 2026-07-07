import { useEffect, useState } from "react";
import {
  getCart,
  removeFromCart,
  clearCart,
} from "../utils/cart";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);

  // Undo state
  const [undoItem, setUndoItem] = useState(null);
  const [showUndo, setShowUndo] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setCart(getCart());
  }, []);

  const refresh = () => setCart(getCart());

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // -------------------------
  // REMOVE WITH UNDO SUPPORT
  // -------------------------
  const handleRemoveItem = (id) => {
    const currentCart = getCart();
    const itemToRemove = currentCart.find((i) => i.id === id);

    if (!itemToRemove) return;

    removeFromCart(id);
    refresh();

    setUndoItem(itemToRemove);
    setShowUndo(true);

    setTimeout(() => {
      setShowUndo(false);
      setUndoItem(null);
    }, 4000);
  };

  // -------------------------
  // UNDO REMOVE
  // -------------------------
  const handleUndo = () => {
    if (!undoItem) return;

    const currentCart = getCart();

    const existing = currentCart.find(
      (i) => i.id === undoItem.id
    );

    if (existing) {
      existing.qty += undoItem.qty;
    } else {
      currentCart.push(undoItem);
    }

    localStorage.setItem("cart", JSON.stringify(currentCart));

    setUndoItem(null);
    setShowUndo(false);
    refresh();
  };

  // -------------------------
  // CLEAR CART
  // -------------------------
  const handleClearCart = () => {
    clearCart();
    refresh();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Cart</h1>

        {cart.length > 0 && (
          <button
            onClick={handleClearCart}
            className="text-sm bg-red-600 text-white px-4 py-2 rounded"
          >
            Clear Cart
          </button>
        )}
      </div>

      {/* ITEMS */}
      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className="border p-4 mb-3 rounded flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">{item.name}</h3>
              <p>
                ${item.price} × {item.qty}
              </p>
            </div>

            <button
              onClick={() => handleRemoveItem(item.id)}
              className="text-red-500 hover:underline"
            >
              Remove
            </button>
          </div>
        ))
      )}

      {/* TOTAL */}
      <div className="text-2xl font-bold mt-6">
        Total: ${total.toFixed(2)}
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-3 mt-6">
        <button
          onClick={() => navigate("/checkout")}
          disabled={cart.length === 0}
          className={`px-6 py-3 rounded text-white ${
            cart.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-600"
          }`}
        >
          Proceed to Checkout
        </button>

        {cart.length > 0 && (
          <button
            onClick={handleClearCart}
            className="px-6 py-3 rounded bg-gray-800 text-white"
          >
            Cancel Order
          </button>
        )}
      </div>

      {/* -------------------------
          UNDO SNACKBAR
      ------------------------- */}
      {showUndo && undoItem && (
        <div className="fixed bottom-5 right-5 bg-gray-900 text-white px-4 py-3 rounded shadow-lg flex items-center gap-4">
          <span>
            Removed <b>{undoItem.name}</b>
          </span>

          <button
            onClick={handleUndo}
            className="text-green-400 font-bold hover:underline"
          >
            Undo
          </button>
        </div>
      )}
    </div>
  );
}