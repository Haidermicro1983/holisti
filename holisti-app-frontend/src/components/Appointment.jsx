import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import axios from "axios";

export default function Appointment() {
  const navigate = useNavigate();
  const { booking, setBooking } = useBooking();

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);

  // -----------------------------
  // BOOK APPOINTMENT (CLEAN FLOW)
  // -----------------------------
  const handleConfirm = async () => {
    if (!booking?.lab) {
      alert("No lab selected");
      return;
    }

    if (!date || !time) {
      alert("Please select date and time");
      return;
    }

    try {
      setLoading(true);

      // 🔥 CALL BACKEND (NOT FIRESTORE DIRECTLY)
      await axios.post("http://localhost:5000/api/book", {
        userEmail: booking.userEmail,
        lab: booking.lab,
        date,
        time,
        provider: booking.provider || "local",
      });

      // update local state
      setBooking({
        ...booking,
        appointment: { date, time },
        status: "scheduled",
      });

      navigate("/success");

    } catch (err) {
      console.error(err);
      alert("Failed to book appointment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">

      <h1 className="text-2xl font-bold mb-6">
        Book Your Appointment
      </h1>

      {/* LAB INFO */}
      {booking?.lab ? (
        <div className="border p-4 rounded-lg bg-gray-50 mb-6">
          <h2 className="font-semibold mb-1">Selected Lab</h2>

          <p className="font-medium">{booking.lab.name}</p>
          <p className="text-sm text-gray-600">{booking.lab.address}</p>

          {/* show provider type */}
          {booking.provider && (
            <p className="text-xs text-green-600 mt-2">
              Provider: {booking.provider}
            </p>
          )}
        </div>
      ) : (
        <p className="text-gray-500 mb-6">
          No lab selected. Please go back to “Labs Near Me”.
        </p>
      )}

      {/* DATE & TIME */}
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Select Date & Time</h2>

        <div className="flex gap-3 flex-wrap">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="border p-2 rounded"
          />
        </div>
      </div>

      {/* CONFIRM BUTTON */}
      <button
        onClick={handleConfirm}
        disabled={loading}
        className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50"
      >
        {loading ? "Booking..." : "Confirm Appointment"}
      </button>
    </div>
  );
}