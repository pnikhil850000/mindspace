// LoadingSpinner.jsx — Reusable loading spinner component
export default function LoadingSpinner({ size = "md", text = "Loading..." }) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-4">
      <div className={`${sizeClasses[size]} border-2 border-teal-100 border-t-teal-500 rounded-full animate-spin`} />
      {text && <p className="text-stone-500 text-sm">{text}</p>}
    </div>
  );
}
