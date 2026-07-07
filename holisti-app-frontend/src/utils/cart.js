export const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    return [];
  }
};

export const saveCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// -----------------------------
// ADD TO CART (FIXED IMMUTABLE)
// -----------------------------
export const addToCart = (item) => {
  const cart = getCart();

  const existingIndex = cart.findIndex((i) => i.id === item.id);

  let updatedCart;

  if (existingIndex !== -1) {
    updatedCart = cart.map((i, idx) =>
      idx === existingIndex
        ? { ...i, qty: (i.qty || 1) + 1 }
        : i
    );
  } else {
    updatedCart = [
      ...cart,
      {
        id: item.id,
        name: item.name,
        price: item.price || 0,
        qty: 1,

        // 🔥 IMPORTANT: preserve type + metadata
        type: item.type || "test",

        // lab-specific fields
        address: item.address || null,
        location: item.location || null,
      },
    ];
  }

  saveCart(updatedCart);
  return updatedCart;
};

// -----------------------------
// REMOVE ONE ITEM
// -----------------------------
export const removeFromCart = (id) => {
  const cart = getCart();
  const updatedCart = cart.filter((item) => item.id !== id);
  saveCart(updatedCart);
  return updatedCart;
};

// -----------------------------
// CLEAR CART
// -----------------------------
export const clearCart = () => {
  localStorage.removeItem("cart");
};