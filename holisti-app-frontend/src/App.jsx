import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import AdminDashboard from "./components/AdminDashboard";
import AdminCalendar from "./components/AdminCalendar";

import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Appointment from "./components/Appointment";

import Panels from "./components/panels";
import PanelDetail from "./components/PanelDetail";
import Labs from "./components/Labs";
import LabsNearMe from "./components/LabsNearMe";

import Success from "./components/Success";
import TestPage from "./components/TestPage";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import { AuthProvider } from "./context/AuthContext";
import { BookingProvider } from "./context/BookingContext";


function AppRoutes() {
  return (
    <div className="bg-green-50 min-h-screen">
      <Navbar />

      <Routes>
        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PUBLIC */}
        <Route path="/" element={<Landing />} />
        <Route path="/panels" element={<Panels />} />
        <Route path="/panel/:id" element={<PanelDetail />} />
        <Route path="/labs" element={<Labs />} />
        <Route path="/labs-near-me" element={<LabsNearMe />} />

        {/* SHOP */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />

        {/* BOOKING */}
        <Route path="/appointment" element={<Appointment />} />

        {/* USER */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/calendar"
          element={
            <AdminRoute>
              <AdminCalendar />
            </AdminRoute>
          }
        />

        <Route path="/success" element={<Success />} />
        <Route path="/test/:id" element={<TestPage />} />

        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BookingProvider>
        <AppRoutes />
      </BookingProvider>
    </AuthProvider>
  );
}


