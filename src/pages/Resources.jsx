// Resources.jsx — Mental health resources page with admin CRUD
import { useState } from "react";
import ResourceCard from "../components/ResourceCard";
import { resources as initialResources } from "../data/mockData";

const TYPES = ["All", "article", "video", "exercise"];

export default function Resources({ role }) {
  const [resources, setResources] = useState(initialResources);
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: "", description: "", type: "article", tag: "", icon: "📖", color: "teal", url: "" });

  const filtered = filter === "All" ? resources : resources.filter((r) => r.type === filter);

  const handleDelete = (id) => {
    setResources((prev) => prev.filter((r) => r.id !== id));
  };

  const handleEdit = (resource) => {
    setEditing(resource.id);
    setForm({ title: resource.title, description: resource.description, type: resource.type, tag: resource.tag, icon: resource.icon, color: resource.color, url: resource.url || "" });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) return;
    if (editing) {
      setResources((prev) => prev.map((r) => r.id === editing ? { ...r, ...form } : r));
      setEditing(null);
    } else {
      setResources((prev) => [...prev, { ...form, id: Date.now() }]);
    }
    setShowForm(false);
    setForm({ title: "", description: "", type: "article", tag: "", icon: "📖", color: "teal", url: "" });
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditing(null);
    setForm({ title: "", description: "", type: "article", tag: "", icon: "📖", color: "teal", url: "" });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Mental Health Resources</h1>
          <p className="text-stone-400 text-sm mt-0.5">Curated articles, videos, and exercises for your wellness.</p>
        </div>
        {role === "admin" && (
          <button
            onClick={() => { setShowForm(!showForm); setEditing(null); }}
            className="bg-teal-500 hover:bg-teal-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all duration-200 hover:shadow-lg hover:shadow-teal-200 hover:scale-105 active:scale-95"
          >
            + Add Resource
          </button>
        )}
      </div>

      {/* Admin Form */}
      {showForm && role === "admin" && (
        <div className="bg-white border border-teal-100 rounded-2xl p-6 shadow-md">
          <h2 className="font-bold text-stone-800 mb-4">{editing ? "Edit Resource" : "Add New Resource"}</h2>
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-stone-500 mb-1 block">Title</label>
              <input name="title" value={form.title} onChange={handleFormChange} placeholder="Resource title" required className="w-full border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-stone-500 mb-1 block">Description</label>
              <textarea name="description" value={form.description} onChange={handleFormChange} placeholder="Short description..." required rows={2} className="w-full border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 resize-none" />
            </div>
            <div>
              <label className="text-xs font-medium text-stone-500 mb-1 block">Type</label>
              <select name="type" value={form.type} onChange={handleFormChange} className="w-full border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 bg-white">
                <option value="article">Article</option>
                <option value="video">Video</option>
                <option value="exercise">Exercise</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-stone-500 mb-1 block">Tag</label>
              <input name="tag" value={form.tag} onChange={handleFormChange} placeholder="e.g. Stress, Anxiety" className="w-full border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300" />
            </div>
            <div>
              <label className="text-xs font-medium text-stone-500 mb-1 block">Icon (emoji)</label>
              <input name="icon" value={form.icon} onChange={handleFormChange} placeholder="📖" className="w-full border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300" />
            </div>
            <div>
              <label className="text-xs font-medium text-stone-500 mb-1 block">Color</label>
              <select name="color" value={form.color} onChange={handleFormChange} className="w-full border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300 bg-white">
                {["teal","indigo","violet","rose","sky","amber","emerald","cyan","lime","orange"].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            {form.type === "video" && (
              <div className="sm:col-span-2">
                <label className="text-xs font-medium text-stone-500 mb-1 block">YouTube URL</label>
                <input name="url" value={form.url} onChange={handleFormChange} placeholder="https://youtube.com/..." className="w-full border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300" />
              </div>
            )}
            <div className="sm:col-span-2 flex gap-3">
              <button type="submit" className="bg-teal-500 hover:bg-teal-600 text-white font-semibold px-5 py-2 rounded-xl text-sm transition-all duration-200">
                {editing ? "Update" : "Add Resource"}
              </button>
              <button type="button" onClick={cancelForm} className="text-stone-400 hover:text-stone-600 text-sm font-medium transition-colors duration-200">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {TYPES.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold capitalize transition-all duration-200
              ${filter === t ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-600 hover:bg-stone-100"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            isAdmin={role === "admin"}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-stone-400 text-sm">No resources found.</div>
      )}
    </div>
  );
}
