import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // 1️⃣ AUTH LOGIN
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const user = cred.user;

      // 2️⃣ GET ROLE FROM FIRESTORE
      const snap = await getDoc(doc(db, "users", user.uid));

      let role = "patient"; // default safe fallback

      if (snap.exists()) {
        role = snap.data()?.role || "patient";
      }

      // 3️⃣ SMALL DELAY (prevents route flicker / hydration race)
      await new Promise((res) => setTimeout(res, 150));

      // 4️⃣ ROLE-BASED REDIRECT
      switch (role) {
        case "admin":
          navigate("/admin/calendar", { replace: true });
          break;

        case "patient":
        default:
          navigate("/dashboard", { replace: true });
          break;
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Login to Holisti
        </h1>

        <form onSubmit={handleLogin}>
          <input
            className="w-full p-3 border rounded mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full p-3 border rounded mb-4"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          No account?{" "}
          <Link className="text-green-600" to="/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
