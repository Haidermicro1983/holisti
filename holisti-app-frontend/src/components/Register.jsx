import React, { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient"); // 👈 DEFAULT USER ROLE
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // 1️⃣ CREATE AUTH USER
      const userCred = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCred.user;

      // 2️⃣ SAVE DISPLAY NAME
      await updateProfile(user, {
        displayName: name,
      });

      // 3️⃣ SAVE ROLE IN FIRESTORE
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name,
        email,
        role, // "admin" OR "patient"
        createdAt: new Date().toISOString(),
      });

      // 4️⃣ REDIRECT BASED ON ROLE
      if (role === "admin") {
        navigate("/admin/calendar", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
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

        <h1 className="text-2xl font-bold text-green-600 mb-6 text-center">
          Create Account
        </h1>

        <form onSubmit={handleRegister}>

          {/* NAME */}
          <input
            className="w-full p-3 border rounded mb-3"
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          {/* EMAIL */}
          <input
            className="w-full p-3 border rounded mb-3"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* PASSWORD */}
          <input
            className="w-full p-3 border rounded mb-4"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* ROLE SELECT */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">
              Register as
            </label>

            <select
              className="w-full p-3 border rounded"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="patient">Patient (User)</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* SUBMIT */}
          <button
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded"
          >
            {loading ? "Creating..." : "Register"}
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link className="text-green-600" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
