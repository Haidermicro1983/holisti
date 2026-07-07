import { useEffect, useState, useCallback, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useAuth } from "../context/AuthContext";

/* -----------------------------
   LAB RANGES
----------------------------- */
const ranges = {
  Hemoglobin: [13.5, 17.5],
  Ferritin: [30, 400],
  WBC: [4, 11],
  VitaminD: [40, 80],
  Testosterone: [500, 900],
  A1c: [4.8, 5.4],
  Glucose: [70, 99],
  TSH: [0.5, 2.5],
};

/* -----------------------------
   HELPERS
----------------------------- */
const getStatus = (value, range) => {
  if (!range) return "normal";
  const [min, max] = range;
  if (value < min) return "low";
  if (value > max) return "high";
  return "normal";
};

const getColor = (status) => {
  switch (status) {
    case "low":
      return "#ef4444";
    case "high":
      return "#f97316";
    default:
      return "#22c55e";
  }
};

export default function Dashboard() {
  const { user, loading } = useAuth();

  const [labs, setLabs] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [insights, setInsights] = useState([]);
  const [error, setError] = useState(null);

  /* -----------------------------
     FETCH DASHBOARD DATA
  ----------------------------- */
  const fetchDashboard = useCallback(async () => {
    if (!user?.uid) return;

    try {
      setError(null);

      const res = await fetch(
        `http://localhost:5000/api/dashboard/${user.uid}`
      );

      if (!res.ok) throw new Error("Failed to load dashboard");

      const data = await res.json();

      setLabs(data.labs || []);
      setAppointments(data.appointments || []);
      setPurchases(data.purchases || []); // ✅ NEW
      setInsights(data.insights || []);
    } catch (err) {
      setError(err.message);
    }
  }, [user?.uid]);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  /* -----------------------------
     DERIVED DATA
  ----------------------------- */
  const enhancedLabs = useMemo(() => {
    return labs.map((lab) => ({
      ...lab,
      range: ranges[lab.marker],
      status: getStatus(lab.value, ranges[lab.marker]),
    }));
  }, [labs]);

  const abnormalLabs = useMemo(
    () => enhancedLabs.filter((l) => l.status !== "normal"),
    [enhancedLabs]
  );

  const riskScore = useMemo(() => {
    let score = 0;
    enhancedLabs.forEach((lab) => {
      if (lab.status !== "normal") score += 10;
    });
    return Math.min(score, 100);
  }, [enhancedLabs]);

  /* -----------------------------
     DOCTOR NARRATIVE REPORT
  ----------------------------- */
  const doctorReport = useMemo(() => {
    if (!enhancedLabs.length) return null;

    const glucose = enhancedLabs.find((l) => l.marker === "Glucose");
    const a1c = enhancedLabs.find((l) => l.marker === "A1c");
    const tsh = enhancedLabs.find((l) => l.marker === "TSH");
    const vitD = enhancedLabs.find((l) => l.marker === "VitaminD");

    const abnormalCount = abnormalLabs.length;

    let report = "";

    report += "Clinical Summary:\n";
    report +=
      "Patient lab review shows metabolic and endocrine evaluation.\n\n";

    report += "Metabolic Assessment:\n";
    if (glucose?.value > 99 || a1c?.value > 5.4) {
      report +=
        "- Early insulin resistance pattern suspected.\n- Recommend dietary changes and repeat A1c in 3 months.\n";
    } else {
      report += "- Glucose metabolism within normal range.\n";
    }

    report += "\nThyroid Function:\n";
    if (tsh?.value > 2.5) {
      report +=
        "- Possible subclinical hypothyroid trend.\n- Recommend full thyroid panel.\n";
    } else {
      report += "- Thyroid markers stable.\n";
    }

    report += "\nVitamin D Status:\n";
    if (vitD?.value < 40) {
      report += "- Vitamin D deficiency detected.\n";
    } else {
      report += "- Vitamin D sufficient.\n";
    }

    report += "\nOverall Assessment:\n";
    report += `- ${abnormalCount} abnormal markers detected.\n`;

    if (abnormalCount >= 3) {
      report += "- Systemic metabolic stress pattern present.\n";
    } else {
      report += "- Mild abnormalities only.\n";
    }

    return report;
  }, [enhancedLabs, abnormalLabs]);

  /* -----------------------------
     CRITICAL ALERTS
  ----------------------------- */
  const criticalAlerts = useMemo(() => {
    const alerts = [];

    const glucose = labs.find((l) => l.marker === "Glucose");
    const a1c = labs.find((l) => l.marker === "A1c");
    const vitD = labs.find((l) => l.marker === "VitaminD");

    if (glucose?.value > 110) alerts.push("High glucose detected");
    if (a1c?.value > 5.7) alerts.push("Pre-diabetic range detected");
    if (vitD?.value < 30) alerts.push("Severe Vitamin D deficiency");

    return alerts;
  }, [labs]);

  /* -----------------------------
     LOADING / AUTH GUARD
  ----------------------------- */
  if (loading) return <div className="p-10">Loading...</div>;
  if (!user) return <div className="p-10">Login required</div>;

  /* -----------------------------
     UI
  ----------------------------- */
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold">
          Holisti Pro Dashboard
        </h1>
        <p className="text-gray-500">
          Labs • Appointments • Purchases • Clinical AI
        </p>
      </div>

      {/* ERROR */}
      {error && (
        <div className="p-3 bg-red-100 text-red-600 rounded">
          {error}
        </div>
      )}

      {/* PURCHASES */}
      <div className="bg-white border rounded-xl p-4">
        <h2 className="font-semibold mb-2">Purchased Tests & Panels</h2>

        {purchases.length === 0 ? (
          <p className="text-gray-500">No purchases yet</p>
        ) : (
          purchases.map((p, i) => (
            <div key={i} className="border-b py-2">
              <p className="font-medium">{p.name}</p>
              <p className="text-sm text-gray-500">
                Status: {p.status || "processing"}
              </p>
            </div>
          ))
        )}
      </div>

      {/* ALERTS */}
      {criticalAlerts.length > 0 && (
        <div className="p-4 bg-red-50 border border-red-200 rounded">
          <h2 className="font-semibold text-red-600 mb-2">
            ⚠ Clinical Alerts
          </h2>
          {criticalAlerts.map((a, i) => (
            <div key={i}>• {a}</div>
          ))}
        </div>
      )}

      {/* INSIGHTS */}
      {insights.length > 0 && (
        <div className="p-4 bg-green-50 border border-green-200 rounded">
          <h2 className="font-semibold text-green-700 mb-2">
            AI Insights
          </h2>
          {insights.map((i, idx) => (
            <div key={idx}>• {i}</div>
          ))}
        </div>
      )}

      {/* DOCTOR REPORT */}
      {doctorReport && (
        <div className="bg-white border rounded-xl p-6 whitespace-pre-line">
          <h2 className="text-xl font-bold mb-3">
            🩺 Physician Narrative Report
          </h2>
          {doctorReport}
        </div>
      )}

      {/* RISK SCORE */}
      <div className="bg-white border rounded-xl p-6">
        <h2 className="text-lg font-semibold">Clinical Risk Score</h2>
        <div className="text-5xl font-bold text-green-600 mt-2">
          {riskScore}/100
        </div>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white border rounded-xl p-4">
          <p className="text-gray-500">Lab Results</p>
          <p className="text-3xl font-bold">{labs.length}</p>
        </div>

        <div className="bg-white border rounded-xl p-4">
          <p className="text-gray-500">Appointments</p>
          <p className="text-3xl font-bold">{appointments.length}</p>
        </div>

        <div className="bg-white border rounded-xl p-4">
          <p className="text-gray-500">Abnormal</p>
          <p className="text-3xl font-bold text-red-500">
            {abnormalLabs.length}
          </p>
        </div>
      </div>

      {/* CHART */}
      <div className="bg-white border rounded-xl p-4">
        <h2 className="font-semibold mb-4">Lab Trends</h2>

        <LineChart width={900} height={300} data={enhancedLabs}>
          <XAxis dataKey="marker" />
          <YAxis />
          <CartesianGrid strokeDasharray="3 3" />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="value"
            stroke="#6366f1"
            dot={({ cx, cy, payload }) => (
              <circle
                cx={cx}
                cy={cy}
                r={6}
                fill={getColor(payload.status)}
              />
            )}
          />
        </LineChart>
      </div>
    </div>
  );
}


