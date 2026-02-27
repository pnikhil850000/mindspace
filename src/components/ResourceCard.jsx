// ResourceCard.jsx — Displays a single resource (article, video, exercise)
export default function ResourceCard({ resource, onEdit, onDelete, isAdmin }) {
  const colorMap = {
    teal: "bg-teal-50 text-teal-700 border-teal-100",
    indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
    violet: "bg-violet-50 text-violet-700 border-violet-100",
    rose: "bg-rose-50 text-rose-700 border-rose-100",
    sky: "bg-sky-50 text-sky-700 border-sky-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
    lime: "bg-lime-50 text-lime-700 border-lime-100",
    orange: "bg-orange-50 text-orange-700 border-orange-100",
  };

  const tagBg = {
    teal: "bg-teal-100 text-teal-600",
    indigo: "bg-indigo-100 text-indigo-600",
    violet: "bg-violet-100 text-violet-600",
    rose: "bg-rose-100 text-rose-600",
    sky: "bg-sky-100 text-sky-600",
    amber: "bg-amber-100 text-amber-600",
    emerald: "bg-emerald-100 text-emerald-600",
    cyan: "bg-cyan-100 text-cyan-600",
    lime: "bg-lime-100 text-lime-600",
    orange: "bg-orange-100 text-orange-600",
  };

  const c = resource.color || "teal";

  return (
    <div className={`rounded-2xl border p-5 ${colorMap[c]} flex flex-col gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group`}>
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{resource.icon}</span>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${tagBg[c]}`}>
            {resource.tag}
          </span>
        </div>
        {resource.type === "video" && (
          <span className="text-xs font-mono text-stone-400 bg-white/60 px-2 py-0.5 rounded-full">
            ▶ {resource.duration}
          </span>
        )}
        {resource.type === "article" && (
          <span className="text-xs text-stone-400 bg-white/60 px-2 py-0.5 rounded-full">
            {resource.readTime}
          </span>
        )}
      </div>

      {/* Content */}
      <div>
        <h3 className="font-semibold text-stone-800 text-sm leading-snug mb-1 group-hover:text-teal-700 transition-colors duration-200">
          {resource.title}
        </h3>
        <p className="text-xs text-stone-500 leading-relaxed">{resource.description}</p>
      </div>

      {/* Steps for exercises */}
      {resource.type === "exercise" && resource.steps && (
        <ol className="mt-1 space-y-1">
          {resource.steps.map((step, i) => (
            <li key={i} className="flex items-center gap-2 text-xs text-stone-600">
              <span className="w-5 h-5 rounded-full bg-white/70 flex items-center justify-center font-semibold text-xs flex-shrink-0">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      )}

      {/* Action row */}
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/40">
        <span className="text-xs font-medium capitalize text-stone-400">{resource.type}</span>
        <div className="flex gap-2">
          {resource.url && (
            <a
              href={resource.url}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-white bg-stone-700 hover:bg-stone-900 px-3 py-1 rounded-full transition-all duration-200 hover:scale-105"
            >
              Watch →
            </a>
          )}
          {isAdmin && (
            <>
              <button
                onClick={() => onEdit && onEdit(resource)}
                className="text-xs font-medium text-stone-500 hover:text-indigo-600 transition-colors duration-200"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete && onDelete(resource.id)}
                className="text-xs font-medium text-stone-400 hover:text-rose-500 transition-colors duration-200"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
