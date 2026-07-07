import { useEffect, useState, useMemo } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

export default function AdminCalendar() {
  const [appointments, setAppointments] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    const q = query(
      collection(db, "appointments"),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, (snap) => {
      setAppointments(
        snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }))
      );
    });

    return () => unsub();
  }, []);

  const grouped = useMemo(() => {
    return appointments.reduce((acc, a) => {
      const date = a.date || "unknown";
      if (!acc[date]) acc[date] = [];
      acc[date].push(a);
      return acc;
    }, {});
  }, [appointments]);

  const dates = Object.keys(grouped).sort();

  const selectedAppointments =
    selectedDate ? grouped[selectedDate] || [] : [];

  return (
    <div className="grid md:grid-cols-3 gap-6">

      {/* LEFT */}
      <div className="border rounded p-4 h-[70vh] overflow-y-auto">
        <h2 className="font-semibold mb-3">Dates</h2>

        {dates.map((date) => (
          <div
            key={date}
            onClick={() => setSelectedDate(date)}
            className={`p-2 mb-2 border rounded cursor-pointer ${
              selectedDate === date ? "bg-green-100" : ""
            }`}
          >
            <p className="font-medium">{date}</p>
            <p className="text-sm text-gray-500">
              {grouped[date].length} appointments
            </p>
          </div>
        ))}
      </div>

      {/* RIGHT */}
      <div className="md:col-span-2 border rounded p-4 h-[70vh] overflow-y-auto">

        {!selectedDate ? (
          <p className="text-gray-500">
            Select a date
          </p>
        ) : (
          <>
            <h2 className="font-semibold mb-4">
              {selectedDate}
            </h2>

            {selectedAppointments.map((a) => (
              <div key={a.id} className="border p-3 rounded mb-3">
                <p className="font-semibold">🏥 {a.lab?.name}</p>
                <p className="text-sm text-gray-600">{a.lab?.address}</p>
                <p className="mt-1">⏰ {a.time}</p>

                <p className="mt-1">
                  Status: <b>{a.status || "scheduled"}</b>
                </p>
              </div>
            ))}
          </>
        )}
      </div>

    </div>
  );
}