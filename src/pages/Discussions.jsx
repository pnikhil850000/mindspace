// Discussions.jsx — Peer support discussion board
import { useState } from "react";
import DiscussionPost from "../components/DiscussionPost";
import { initialDiscussions } from "../data/mockData";

const TAGS = ["All", "Stress", "Anxiety", "Loneliness", "Tips", "Wellness", "General"];

export default function Discussions({ role }) {
  const [posts, setPosts] = useState(initialDiscussions);
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: "", message: "", tag: "General" });

  const filtered = filter === "All" ? posts : posts.filter((p) => p.tag === filter);

  const handleAddReply = (postId, message) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              replies: [
                ...p.replies,
                { id: Date.now(), author: "Anonymous", message, time: "Just now" },
              ],
            }
          : p
      )
    );
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.message.trim()) return;
    const post = {
      id: Date.now(),
      title: newPost.title,
      message: newPost.message,
      author: "Anonymous Student",
      time: "Just now",
      replies: [],
      tag: newPost.tag,
      color: "teal",
    };
    setPosts((prev) => [post, ...prev]);
    setNewPost({ title: "", message: "", tag: "General" });
    setShowForm(false);
  };

  const handleDeletePost = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-800">Peer Support</h1>
          <p className="text-stone-400 text-sm mt-0.5">A safe, supportive space to share and connect.</p>
        </div>
        {role === "student" && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all duration-200 hover:shadow-lg hover:shadow-indigo-200 hover:scale-105 active:scale-95"
          >
            + New Post
          </button>
        )}
      </div>

      {/* Guidelines */}
      <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 flex gap-3">
        <span className="text-xl">🕊️</span>
        <div>
          <p className="text-xs font-semibold text-sky-700 mb-0.5">Community Guidelines</p>
          <p className="text-xs text-sky-500 leading-relaxed">
            Be kind and supportive. No judgment, no unsolicited advice. Everyone's experience is valid.
            You are not alone. 💚
          </p>
        </div>
      </div>

      {/* New Post Form */}
      {showForm && role === "student" && (
        <div className="bg-white border border-indigo-100 rounded-2xl p-6 shadow-md">
          <h2 className="font-bold text-stone-800 mb-4">Share with the community</h2>
          <form onSubmit={handleCreatePost} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-stone-500 mb-1 block">Post Title</label>
              <input
                value={newPost.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                placeholder="What's on your mind?"
                required
                className="w-full border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-all duration-200"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-stone-500 mb-1 block">Your Message</label>
              <textarea
                value={newPost.message}
                onChange={(e) => setNewPost({ ...newPost, message: e.target.value })}
                placeholder="Share your experience, ask for support, or offer a tip..."
                required
                rows={3}
                className="w-full border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-all duration-200 resize-none"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-stone-500 mb-1 block">Tag</label>
              <select
                value={newPost.tag}
                onChange={(e) => setNewPost({ ...newPost, tag: e.target.value })}
                className="w-full border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
              >
                {TAGS.filter(t => t !== "All").map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="flex gap-3">
              <button type="submit" className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-5 py-2 rounded-xl text-sm transition-all duration-200">
                Post Anonymously
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="text-stone-400 hover:text-stone-600 text-sm font-medium transition-colors duration-200">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter Tags */}
      <div className="flex gap-2 flex-wrap">
        {TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setFilter(tag)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200
              ${filter === tag ? "bg-stone-800 text-white" : "text-stone-400 hover:text-stone-600 hover:bg-stone-100"}`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {filtered.length === 0 && (
          <div className="text-center py-16 text-stone-400 text-sm">No posts yet. Be the first to share!</div>
        )}
        {filtered.map((post) => (
          <div key={post.id} className="relative">
            <DiscussionPost post={post} onAddReply={handleAddReply} isAdmin={role === "admin"} />
            {role === "admin" && (
              <button
                onClick={() => handleDeletePost(post.id)}
                className="absolute top-4 right-4 text-xs text-stone-300 hover:text-rose-500 transition-colors duration-200 font-medium"
              >
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
