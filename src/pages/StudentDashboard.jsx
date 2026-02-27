// StudentDashboard.jsx — Main landing page for students
import { Link } from "react-router-dom";
import { helplines } from "../data/mockData";

export default function StudentDashboard() {
  const tips = [
    "Take a 5-minute break every hour of studying.",
    "Stay hydrated — your brain needs water to focus.",
    "Reach out to a friend today — connection helps.",
    "Write down 3 things you're grateful for tonight.",
    "A short walk can reset your mood effectively.",
  ];

  const today = new Date();
  const tipIndex = today.getDate() % tips.length;
  const dailyTip = tips[tipIndex];

  const quickLinks = [
    { to: "/resources", icon: "📚", label: "Browse Resources", desc: "Articles, videos & exercises", color: "teal" },
    { to: "/discussions", icon: "💬", label: "Peer Support", desc: "Share & connect with others", color: "indigo" },
    { to: "/request-session", icon: "📝", label: "Book a Session", desc: "Request counseling help", color: "violet" },
  ];

  const colorMap = {
    teal: "border-teal-100 bg-teal-50 hover:border-teal-300",
    indigo: "border-indigo-100 bg-indigo-50 hover:border-indigo-300",
    violet: "border-violet-100 bg-violet-50 hover:border-violet-300",
  };

  const iconBg = {
    teal: "bg-teal-100 text-teal-600",
    indigo: "bg-indigo-100 text-indigo-600",
    violet: "bg-violet-100 text-violet-600",
  };

  const labelColor = {
    teal: "text-teal-700",
    indigo: "text-indigo-700",
    violet: "text-violet-700",
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Welcome */}
      <div className="bg-gradient-to-br from-teal-500 to-emerald-500 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
        <div className="relative">
          <p className="text-teal-100 text-sm font-medium mb-1">Welcome back 👋</p>
          <h1 className="text-3xl font-bold mb-2">How are you feeling today?</h1>
          <p className="text-teal-50 text-sm max-w-md">
            MindSpace is here to support your mental wellness journey. You're not alone.
          </p>
        </div>
      </div>

      {/* Daily Tip */}
      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 flex items-start gap-4">
        <div className="text-2xl">💡</div>
        <div>
          <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-1">Tip of the Day</p>
          <p className="text-stone-700 text-sm">{dailyTip}</p>
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-lg font-bold text-stone-800 mb-4">Quick Access</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-2xl border p-5 flex flex-col gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 ${colorMap[link.color]}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${iconBg[link.color]}`}>
                {link.icon}
              </div>
              <div>
                <p className={`font-semibold text-sm ${labelColor[link.color]}`}>{link.label}</p>
                <p className="text-xs text-stone-400 mt-0.5">{link.desc}</p>
              </div>
              <span className={`text-xs font-semibold ${labelColor[link.color]} opacity-70`}>Go →</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Emergency Helplines */}
      <div>
        <h2 className="text-lg font-bold text-stone-800 mb-1">🆘 Emergency Helplines</h2>
        <p className="text-xs text-stone-400 mb-4">If you're in crisis, please reach out immediately.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {helplines.map((line) => (
            <div
              key={line.name}
              className="bg-white border border-rose-100 rounded-xl p-4 hover:border-rose-200 hover:shadow-sm transition-all duration-200"
            >
              <p className="font-semibold text-sm text-stone-800">{line.name}</p>
              <p className="text-teal-600 font-mono text-sm font-semibold mt-1">{line.number}</p>
              <p className="text-xs text-stone-400 mt-0.5">{line.hours}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mood Check */}
      <div className="bg-white border border-stone-100 rounded-2xl p-6">
        <h2 className="font-bold text-stone-800 mb-1">How are you feeling right now?</h2>
        <p className="text-xs text-stone-400 mb-4">Your check-in is private and stored only on this device.</p>
        <div className="flex gap-3 flex-wrap">
          {[["😊", "Good"], ["😐", "Okay"], ["😔", "Low"], ["😤", "Stressed"], ["😴", "Tired"]].map(([emoji, label]) => (
            <button
              key={label}
              onClick={() => {
                const el = document.getElementById("mood-response");
                if (el) el.textContent = `Thanks for sharing — feeling ${label.toLowerCase()} is okay. 💚`;
              }}
              className="flex flex-col items-center gap-1 px-4 py-3 rounded-xl border border-stone-100 hover:border-teal-300 hover:bg-teal-50 transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <span className="text-2xl">{emoji}</span>
              <span className="text-xs text-stone-500">{label}</span>
            </button>
          ))}
        </div>
        <p id="mood-response" className="text-sm text-teal-600 mt-4 min-h-[1.5rem] transition-all duration-300"></p>
      </div>
    </div>
  );
}
