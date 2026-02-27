// AdminDashboard.jsx — Admin overview with session requests
import { useState } from "react";
import { Link } from "react-router-dom";
import { sessionRequests as initialRequests } from "../data/mockData";

export default function AdminDashboard() {
  const [requests, setRequests] = useState(() => {
    try {
      const stored = localStorage.getItem("mindspace_sessions");
      const extra = stored ? JSON.parse(stored) : [];
      return [...initialRequests, ...extra];
    } catch {
      return initialRequests;
    }
  });

  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? requests : requests.filter((r) => r.status === filter);

  const markReviewed = (id) => {
    setRequests((prev) => prev.map((r) => r.id === id ? { ...r, status: "Reviewed" } : r));
  };

  const stats = [
    { label: "Total Requests", value: requests.length, icon: "📋", color: "teal" },
    { label: "Pending", value: requests.filter(r => r.status === "Pending").length, icon: "⏳", color: "amber" },
    { label: "Reviewed", value: requests.filter(r => r.status === "Reviewed").length, icon: "✅", color: "emerald" },
  ];

  const statColors = {
    teal: "bg-teal-50 border-teal-100 text-teal-700",
    amber: "bg-amber-50 border-amber-100 text-amber-700",
    emerald: "bg-emerald-50 border-emerald-100 text-emerald-700",
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Admin Dashboard</h1>
          <p className="text-stone-400 text-sm mt-0.5">Counselor overview · MindSpace</p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/resources"
            className="text-sm font-semibold bg-violet-100 text-violet-700 hover:bg-violet-200 px-4 py-2 rounded-xl transition-colors duration-200"
          >
            Manage Resources
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className={`rounded-2xl border p-5 ${statColors[s.color]}`}>
            <div className="text-2xl mb-2">{s.icon}</div>
            <div className="text-3xl font-bold">{s.value}</div>
            <div className="text-xs font-medium mt-1 opacity-70">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Session Requests */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-stone-800">Session Requests</h2>
          <div className="flex gap-2">
            {["All", "Pending", "Reviewed"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-200
                  ${filter === f ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-600 hover:bg-stone-100"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filtered.length === 0 && (
            <div className="text-center py-10 text-stone-400 text-sm">No requests found.</div>
          )}
          {filtered.map((req) => (
            <div
              key={req.id}
              className="bg-white border border-stone-100 rounded-2xl p-5 hover:shadow-sm transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-semibold text-stone-800 text-sm">👤 {req.name}</span>
                    <span className="text-xs bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full font-semibold">
                      {req.concern}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold
                      ${req.status === "Pending" ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-emerald-600"}`}>
                      {req.status}
                    </span>
                  </div>
                  {req.message && (
                    <p className="text-sm text-stone-500 mb-2 leading-relaxed">{req.message}</p>
                  )}
                  <div className="flex gap-4 text-xs text-stone-400">
                    <span>📅 {req.date}</span>
                    <span>⏰ {req.time}</span>
                    <span>Submitted: {req.submitted}</span>
                  </div>
                </div>
                {req.status === "Pending" && (
                  <button
                    onClick={() => markReviewed(req.id)}
                    className="text-xs font-semibold text-emerald-600 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-xl transition-all duration-200 flex-shrink-0"
                  >
                    Mark Reviewed
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Link
          to="/discussions"
          className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 hover:border-indigo-300 hover:shadow-md transition-all duration-300 group"
        >
          <div className="text-2xl mb-2">💬</div>
          <p className="font-semibold text-indigo-700">Monitor Discussions</p>
          <p className="text-xs text-indigo-400 mt-1">View peer support posts</p>
        </Link>
        <Link
          to="/resources"
          className="bg-violet-50 border border-violet-100 rounded-2xl p-5 hover:border-violet-300 hover:shadow-md transition-all duration-300 group"
        >
          <div className="text-2xl mb-2">📚</div>
          <p className="font-semibold text-violet-700">Manage Resources</p>
          <p className="text-xs text-violet-400 mt-1">Add, edit, and remove content</p>
        </Link>
      </div>
    </div>
  );
}
