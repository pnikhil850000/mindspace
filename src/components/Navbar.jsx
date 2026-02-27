// Navbar.jsx — Top navigation bar
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar({ role }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSwitchRole = () => {
    localStorage.removeItem("mindspace_role");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  const studentLinks = [
    { to: "/student", label: "Dashboard", icon: "🏠" },
    { to: "/resources", label: "Resources", icon: "📚" },
    { to: "/discussions", label: "Peer Support", icon: "💬" },
    { to: "/request-session", label: "Book Session", icon: "📝" },
  ];

  const adminLinks = [
    { to: "/admin", label: "Dashboard", icon: "📊" },
    { to: "/resources", label: "Resources", icon: "📚" },
    { to: "/discussions", label: "Discussions", icon: "💬" },
  ];

  const links = role === "admin" ? adminLinks : studentLinks;

  return (
    <nav className="bg-white border-b border-stone-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to={role === "admin" ? "/admin" : "/student"} className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center text-white text-sm font-bold shadow-md group-hover:scale-105 transition-transform duration-200">
            M
          </div>
          <span className="font-semibold text-stone-800 tracking-tight">
            Mind<span className="text-teal-500">Space</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-all duration-200
                ${isActive(link.to)
                  ? "bg-teal-50 text-teal-700 font-semibold"
                  : "text-stone-500 hover:text-stone-800 hover:bg-stone-50"
                }`}
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Role Badge + Switch */}
        <div className="flex items-center gap-3">
          <span className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
            ${role === "admin"
              ? "bg-violet-100 text-violet-700"
              : "bg-teal-100 text-teal-700"
            }`}>
            {role === "admin" ? "🛡️ Admin" : "🎓 Student"}
          </span>
          <button
            onClick={handleSwitchRole}
            className="text-xs text-stone-400 hover:text-rose-500 transition-colors duration-200 font-medium"
          >
            Switch Role
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden border-t border-stone-100 px-4 py-2 flex gap-2 overflow-x-auto">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap flex items-center gap-1 transition-all duration-200
              ${isActive(link.to)
                ? "bg-teal-50 text-teal-700"
                : "text-stone-500 hover:bg-stone-50"
              }`}
          >
            <span>{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
