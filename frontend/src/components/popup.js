import React, { useEffect } from "react";

// show popup message for limited time
export default function Popup({ isError, message, onClose, time }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, time);

    return () => clearTimeout(timer);
  }, [onClose, time]);

  return (
    <div
      className={`fixed bottom-6 left-6 z-50 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lift transition-all ${
        isError ? "bg-rose-500" : "bg-emerald-500"
      }`}
    >
      <span className="text-base">{isError ? "⚠" : "✓"}</span>
      {message}
    </div>
  );
}
