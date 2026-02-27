// RequestSession.jsx — Therapy session booking page
import SessionForm from "../components/SessionForm";
import { helplines } from "../data/mockData";

export default function RequestSession() {
  const handleSubmit = (request) => {
    try {
      const stored = localStorage.getItem("mindspace_sessions");
      const existing = stored ? JSON.parse(stored) : [];
      localStorage.setItem("mindspace_sessions", JSON.stringify([...existing, request]));
    } catch (e) {
      // If storage fails, silently continue — form still shows confirmation
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-2">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-stone-800">Request a Session</h1>
            <p className="text-stone-400 text-sm mt-0.5">
              Fill in the form below and a counselor will reach out to confirm your appointment.
            </p>
          </div>

          <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm">
            <SessionForm onSubmit={handleSubmit} />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* What to expect */}
          <div className="bg-teal-50 border border-teal-100 rounded-2xl p-5">
            <h3 className="font-semibold text-teal-800 mb-3">What to expect</h3>
            <ul className="space-y-2">
              {[
                "Your request is completely confidential.",
                "A counselor will review and confirm timing.",
                "Sessions are non-judgmental and supportive.",
                "You can stay anonymous if you prefer.",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-teal-600">
                  <span className="mt-0.5 text-teal-400">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency note */}
          <div className="bg-rose-50 border border-rose-100 rounded-2xl p-5">
            <h3 className="font-semibold text-rose-700 mb-1 flex items-center gap-1">
              🆘 In Crisis?
            </h3>
            <p className="text-xs text-rose-500 mb-3">
              If you're in immediate distress, please contact a helpline — don't wait for a session.
            </p>
            {helplines.slice(0, 3).map((line) => (
              <div key={line.name} className="mb-2">
                <p className="text-xs font-semibold text-stone-700">{line.name}</p>
                <p className="text-xs font-mono text-rose-600">{line.number}</p>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="bg-stone-50 border border-stone-100 rounded-2xl p-5">
            <p className="text-xs text-stone-400 leading-relaxed">
              <strong className="text-stone-500">Note:</strong> This is a demo platform. No real appointment is booked. For actual support, please reach out to your institution's counseling center.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
