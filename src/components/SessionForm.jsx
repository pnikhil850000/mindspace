// SessionForm.jsx — Therapy session request form
import { useState } from "react";
import { concernTypes } from "../data/mockData";

export default function SessionForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    concern: "",
    date: "",
    time: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.concern) e.concern = "Please select a concern type.";
    if (!form.date) e.date = "Please pick a preferred date.";
    if (!form.time) e.time = "Please pick a preferred time.";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) {
      setErrors(e2);
      return;
    }
    const request = {
      id: Date.now(),
      name: form.name || "Anonymous",
      concern: form.concern,
      date: form.date,
      time: form.time,
      message: form.message,
      status: "Pending",
      submitted: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    };
    onSubmit(request);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center animate-pulse-once">
        <div className="text-5xl mb-4">🌿</div>
        <h3 className="text-xl font-semibold text-emerald-800 mb-2">Request Received</h3>
        <p className="text-emerald-600 text-sm">
          Thank you for reaching out. A counselor will review your request and get back to you soon.
          Remember, seeking help is a sign of strength.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm({ name: "", concern: "", date: "", time: "", message: "" }); }}
          className="mt-6 text-sm font-semibold text-emerald-700 hover:text-emerald-900 underline transition-colors duration-200"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-stone-600 mb-1.5">
          Your Name <span className="text-stone-300 font-normal">(optional / anonymous)</span>
        </label>
        <input
          type="text"
          name="name"
          placeholder="Leave blank to stay anonymous"
          value={form.name}
          onChange={handleChange}
          className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 transition-all duration-200"
        />
      </div>

      {/* Concern */}
      <div>
        <label className="block text-sm font-medium text-stone-600 mb-1.5">
          Concern Type <span className="text-rose-400">*</span>
        </label>
        <select
          name="concern"
          value={form.concern}
          onChange={handleChange}
          className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 transition-all duration-200 bg-white"
        >
          <option value="">Select a concern...</option>
          {concernTypes.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {errors.concern && <p className="text-rose-500 text-xs mt-1">{errors.concern}</p>}
      </div>

      {/* Date & Time */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-stone-600 mb-1.5">
            Preferred Date <span className="text-rose-400">*</span>
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 transition-all duration-200"
          />
          {errors.date && <p className="text-rose-500 text-xs mt-1">{errors.date}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-600 mb-1.5">
            Preferred Time <span className="text-rose-400">*</span>
          </label>
          <select
            name="time"
            value={form.time}
            onChange={handleChange}
            className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 transition-all duration-200 bg-white"
          >
            <option value="">Select time...</option>
            {["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"].map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.time && <p className="text-rose-500 text-xs mt-1">{errors.time}</p>}
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-stone-600 mb-1.5">
          Brief Description <span className="text-stone-300 font-normal">(optional)</span>
        </label>
        <textarea
          name="message"
          placeholder="Briefly describe what you'd like to talk about..."
          value={form.message}
          onChange={handleChange}
          rows={3}
          className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 transition-all duration-200 resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-teal-500 hover:bg-teal-600 active:scale-98 text-white font-semibold py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-teal-200 text-sm"
      >
        Submit Request 🌿
      </button>

      <p className="text-center text-xs text-stone-400">
        Your privacy is important. No personal data is required.
      </p>
    </form>
  );
}
