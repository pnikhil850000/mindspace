// RoleSelect.jsx — Landing page for role selection
import { useNavigate } from "react-router-dom";

export default function RoleSelect() {
  const navigate = useNavigate();

  const selectRole = (role) => {
    localStorage.setItem("mindspace_role", role);
    navigate(role === "admin" ? "/admin" : "/student");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-stone-50 to-emerald-50 flex flex-col items-center justify-center p-6">
      {/* Background decorations */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-teal-100 rounded-full opacity-30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-20 w-48 h-48 bg-emerald-100 rounded-full opacity-30 blur-3xl pointer-events-none" />

      {/* Logo */}
      <div className="text-center mb-12 relative">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white text-2xl font-bold shadow-xl mx-auto mb-4">
          M
        </div>
        <h1 className="text-4xl font-bold text-stone-800 tracking-tight">
          Mind<span className="text-teal-500">Space</span>
        </h1>
        <p className="text-stone-400 mt-2 text-sm max-w-xs">
          A supportive platform for student mental health, peer connections, and wellness resources.
        </p>
      </div>

      {/* Role Cards */}
      <div className="grid sm:grid-cols-2 gap-5 w-full max-w-lg">
        {/* Student */}
        <button
          onClick={() => selectRole("student")}
          className="group bg-white rounded-3xl border border-stone-100 p-8 text-left shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 hover:border-teal-200"
        >
          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">🎓</div>
          <h2 className="text-lg font-bold text-stone-800 mb-1">Continue as Student</h2>
          <p className="text-sm text-stone-400 leading-relaxed">
            Access resources, join peer discussions, and request counseling sessions.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-600 group-hover:gap-3 transition-all duration-200">
            Get started <span>→</span>
          </div>
        </button>

        {/* Admin */}
        <button
          onClick={() => selectRole("admin")}
          className="group bg-white rounded-3xl border border-stone-100 p-8 text-left shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 hover:border-violet-200"
        >
          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">🛡️</div>
          <h2 className="text-lg font-bold text-stone-800 mb-1">Continue as Admin</h2>
          <p className="text-sm text-stone-400 leading-relaxed">
            Manage resources, review session requests, and monitor discussions.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 group-hover:gap-3 transition-all duration-200">
            Admin panel <span>→</span>
          </div>
        </button>
      </div>

      {/* Disclaimer */}
      <p className="mt-10 text-xs text-stone-400 text-center max-w-sm">
        ⚠️ This platform is for educational purposes and does not replace professional medical advice.
        In an emergency, please call a local helpline.
      </p>
    </div>
  );
}
