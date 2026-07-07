import AdminCalendar from "./AdminCalendar";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { role, loading } = useAuth();

  const isAdmin = role === "admin";

  // -----------------------------
  // AUTH LOADING STATE
  // -----------------------------
  if (loading) {
    return (
      <div className="p-6">
        Checking admin access...
      </div>
    );
  }

  // -----------------------------
  // ACCESS CONTROL
  // -----------------------------
  if (!isAdmin) {
    return (
      <div className="p-6 text-red-600 font-semibold">
        Access Denied
      </div>
    );
  }

  // -----------------------------
  // ADMIN DASHBOARD UI
  // -----------------------------
  return (
    <div className="p-6 max-w-7xl mx-auto">

      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Admin Dashboard
        </h1>

        <p className="text-gray-600 mt-1">
          Manage appointments, labs, and scheduling in real time
        </p>
      </div>

      {/* QUICK STATS PLACEHOLDER (OPTIONAL EXPAND LATER) */}
      <div className="grid grid-cols-3 gap-4 mb-8">

        <div className="border rounded p-4">
          <p className="text-gray-500 text-sm">System</p>
          <p className="font-semibold text-green-600">
            Active
          </p>
        </div>

        <div className="border rounded p-4">
          <p className="text-gray-500 text-sm">Mode</p>
          <p className="font-semibold">
            Live Booking
          </p>
        </div>

        <div className="border rounded p-4">
          <p className="text-gray-500 text-sm">Calendar</p>
          <p className="font-semibold text-blue-600">
            Synced
          </p>
        </div>

      </div>

      {/* MAIN CALENDAR SYSTEM */}
      <div className="bg-white border rounded-xl p-4 shadow-sm">

        <h2 className="text-xl font-semibold mb-4">
          Appointment Calendar
        </h2>

        <AdminCalendar />

      </div>

    </div>
  );
}