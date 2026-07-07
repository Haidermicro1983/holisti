import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, LogOut, Calendar } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useEffect, useState } from "react";
import { getCart } from "../utils/cart";

export default function Navbar({ currentUser }) {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);

  // -----------------------------
  // CART SYNC
  // -----------------------------
  useEffect(() => {
    const updateCart = () => {
      const cart = getCart();
      const count = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
      setCartCount(count);
    };

    updateCart();
    const interval = setInterval(updateCart, 1000);

    return () => clearInterval(interval);
  }, []);

  // -----------------------------
  // ADMIN CHECK (V3 SAFE)
  // -----------------------------
  useEffect(() => {
    const role = currentUser?.role;

    // fallback: email-based admin
    const emailAdmin = currentUser?.email === "admin@holisti.com";

    setIsAdmin(role === "admin" || emailAdmin);
  }, [currentUser]);

  // -----------------------------
  // LOGOUT
  // -----------------------------
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  const displayName =
    currentUser?.displayName || currentUser?.email;

  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* LOGO */}
        <Link
          to="/"
          className="text-2xl font-bold text-green-600"
        >
          Holisti
        </Link>

        {/* NAV LINKS (DESKTOP) */}
        <div className="hidden md:flex gap-6 text-sm text-gray-600">
          <Link to="/panels" className="hover:text-green-600">
            Panels
          </Link>
          <Link to="/labs" className="hover:text-green-600">
            Labs
          </Link>
          <Link to="/labs-near-me" className="hover:text-green-600">
            Near Me
          </Link>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {/* CART */}
          <button
            onClick={() => navigate("/cart")}
            className="relative"
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-green-600 text-white text-[10px] px-1.5 rounded-full">
                {cartCount}
              </span>
            )}
          </button>

          {/* ADMIN TOOLS */}
          {isAdmin && (
            <div className="flex items-center gap-2">

              <button
                onClick={() => navigate("/admin")}
                className="px-3 py-1 text-sm bg-black text-white rounded"
              >
                Admin
              </button>

              <button
                onClick={() => navigate("/admin/calendar")}
                className="px-3 py-1 text-sm bg-gray-800 text-white rounded flex items-center gap-1"
              >
                <Calendar size={14} />
                Calendar
              </button>
            </div>
          )}

          {/* AUTH */}
          {currentUser ? (
            <div className="flex items-center gap-3">

              <div className="flex items-center gap-1 text-sm text-gray-600">
                <User size={16} />
                <span className="hidden md:inline">
                  {displayName}
                </span>
              </div>

              <button
                onClick={() => navigate("/dashboard")}
                className="px-3 py-1 text-sm bg-green-600 text-white rounded"
              >
                Dashboard
              </button>

              <button
                onClick={handleLogout}
                className="flex items-center gap-1 px-3 py-1 text-sm bg-red-500 text-white rounded"
              >
                <LogOut size={14} />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">

              <Link
                to="/login"
                className="px-3 py-1 text-sm border border-green-600 text-green-600 rounded"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-3 py-1 text-sm bg-green-600 text-white rounded"
              >
                Register
              </Link>
            </div>
          )}

        </div>
      </div>
    </header>
  );
}