// DisclaimerBanner.jsx — Safety disclaimer shown across the platform
import { useState } from "react";

export default function DisclaimerBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 flex items-center justify-between gap-4 text-sm">
      <div className="flex items-center gap-2 text-amber-800 flex-1">
        <span className="text-base">⚠️</span>
        <span>
          <strong>Educational Platform:</strong> MindSpace does not replace professional medical advice.
          If you're in crisis, please contact a helpline immediately.
        </span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="text-amber-600 hover:text-amber-900 font-bold text-lg leading-none transition-colors duration-200 flex-shrink-0"
        aria-label="Dismiss disclaimer"
      >
        ×
      </button>
    </div>
  );
}
