// App.jsx — Root component with routing
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import DisclaimerBanner from "./components/DisclaimerBanner";

import RoleSelect from "./pages/RoleSelect";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Resources from "./pages/Resources";
import Discussions from "./pages/Discussions";
import RequestSession from "./pages/RequestSession";

// Layout wraps pages that need Navbar
function AppLayout({ role, children }) {
  return (
    <div className="min-h-screen bg-stone-50">
      <DisclaimerBanner />
      <Navbar role={role} />
      <main className="pb-16">
        {children}
      </main>
    </div>
  );
}

// Protected route — redirects to / if no role
function Protected({ role, children }) {
  if (!role) return <Navigate to="/" replace />;
  return children;
}

function AppRoutes() {
  const [role, setRole] = useState(() => localStorage.getItem("mindspace_role") || null);

  // Listen for role changes across app
  useEffect(() => {
    const handler = () => setRole(localStorage.getItem("mindspace_role") || null);
    window.addEventListener("storage", handler);
    // Poll for role changes (role select sets via navigate)
    const interval = setInterval(() => {
      const current = localStorage.getItem("mindspace_role");
      setRole(current);
    }, 300);
    return () => {
      window.removeEventListener("storage", handler);
      clearInterval(interval);
    };
  }, []);

  return (
    <Routes>
      {/* Role Selection */}
      <Route path="/" element={<RoleSelect />} />

      {/* Student Routes */}
      <Route
        path="/student"
        element={
          <Protected role={role}>
            <AppLayout role={role}>
              <StudentDashboard />
            </AppLayout>
          </Protected>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <Protected role={role}>
            <AppLayout role={role}>
              <AdminDashboard />
            </AppLayout>
          </Protected>
        }
      />

      {/* Shared Routes */}
      <Route
        path="/resources"
        element={
          <Protected role={role}>
            <AppLayout role={role}>
              <Resources role={role} />
            </AppLayout>
          </Protected>
        }
      />
      <Route
        path="/discussions"
        element={
          <Protected role={role}>
            <AppLayout role={role}>
              <Discussions role={role} />
            </AppLayout>
          </Protected>
        }
      />
      <Route
        path="/request-session"
        element={
          <Protected role={role}>
            <AppLayout role={role}>
              <RequestSession />
            </AppLayout>
          </Protected>
        }
      />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
