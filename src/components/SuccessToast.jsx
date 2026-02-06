import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SuccessToast({ open, onClose, title, message }) {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => onClose?.(), 3200);
    return () => clearTimeout(t);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.99 }}
          transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
          className="fixed bottom-4 right-4 z-[999] w-[calc(100%-2rem)] max-w-sm"
          role="status"
          aria-live="polite"
        >
          <div className="rounded-2xl border-soft bg-zinc-950/70 backdrop-blur-md shadow-lift p-4">
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl border-soft bg-white/5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-zinc-100">
                  {title || "Sent"}
                </div>
                <div className="mt-1 text-sm text-zinc-300 leading-relaxed">
                  {message ||
                    "Thanks — your message is in. We’ll reply soon with next steps."}
                </div>
              </div>

              <button
                onClick={onClose}
                className="ml-auto rounded-xl px-2 py-1 text-xs text-zinc-300 hover:text-white hover:bg-white/5 transition"
                aria-label="Close"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
