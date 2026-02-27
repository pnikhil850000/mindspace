// DiscussionPost.jsx — Single discussion post with replies
import { useState } from "react";

const tagColors = {
  Stress: "bg-rose-100 text-rose-600",
  Loneliness: "bg-indigo-100 text-indigo-600",
  Tips: "bg-emerald-100 text-emerald-600",
  Anxiety: "bg-amber-100 text-amber-600",
  Wellness: "bg-teal-100 text-teal-600",
  General: "bg-stone-100 text-stone-500",
};

export default function DiscussionPost({ post, onAddReply, isAdmin }) {
  const [showReplies, setShowReplies] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [showReplyBox, setShowReplyBox] = useState(false);

  const handleSubmitReply = () => {
    if (!replyText.trim()) return;
    onAddReply(post.id, replyText.trim());
    setReplyText("");
    setShowReplyBox(false);
    setShowReplies(true);
  };

  const tagClass = tagColors[post.tag] || tagColors["General"];

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
      {/* Post Header */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${tagClass}`}>
              {post.tag}
            </span>
            <span className="text-xs text-stone-400">{post.time}</span>
          </div>
          <span className="text-xs text-stone-400 bg-stone-50 px-2 py-0.5 rounded-full flex-shrink-0">
            👤 {post.author}
          </span>
        </div>

        <h3 className="font-semibold text-stone-800 mb-2 leading-snug">{post.title}</h3>
        <p className="text-sm text-stone-500 leading-relaxed">{post.message}</p>
      </div>

      {/* Action Bar */}
      <div className="px-5 pb-3 flex items-center gap-4 border-t border-stone-50 pt-3">
        <button
          onClick={() => setShowReplies(!showReplies)}
          className="text-xs text-stone-400 hover:text-teal-600 transition-colors duration-200 font-medium flex items-center gap-1"
        >
          💬 {post.replies.length} {post.replies.length === 1 ? "reply" : "replies"}
        </button>
        {!isAdmin && (
          <button
            onClick={() => setShowReplyBox(!showReplyBox)}
            className="text-xs text-teal-500 hover:text-teal-700 transition-colors duration-200 font-semibold flex items-center gap-1"
          >
            + Reply
          </button>
        )}
      </div>

      {/* Replies */}
      {showReplies && post.replies.length > 0 && (
        <div className="border-t border-stone-50 bg-stone-50/50 px-5 py-3 space-y-3">
          {post.replies.map((reply) => (
            <div key={reply.id} className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                💚
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-semibold text-stone-600">{reply.author}</span>
                  <span className="text-xs text-stone-300">{reply.time}</span>
                </div>
                <p className="text-sm text-stone-500">{reply.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reply Input */}
      {showReplyBox && !isAdmin && (
        <div className="border-t border-stone-100 px-5 py-3 flex gap-2">
          <input
            type="text"
            placeholder="Write a supportive reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmitReply()}
            className="flex-1 text-sm border border-stone-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-300 transition-all duration-200"
          />
          <button
            onClick={handleSubmitReply}
            className="bg-teal-500 hover:bg-teal-600 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Send
          </button>
        </div>
      )}
    </div>
  );
}
