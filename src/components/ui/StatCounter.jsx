import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * Minimal animated counter for credibility stats
 * - Starts when in view
 * - Respects reduced motion
 */
export default function StatCounter({ value = 0, suffix = "" }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px", once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    if (reduce) {
      setDisplay(value);
      return;
    }

    const from = 0;
    const to = Number(value) || 0;
    const durationMs = 900;

    let start = null;
    let rafId = null;

    const tick = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / durationMs, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(from + (to - from) * eased));

      if (p < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reduce, value]);

  return (
    <div ref={ref} className="flex items-end gap-1">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.35 }}
        className="text-3xl font-semibold tracking-tight text-zinc-100"
      >
        {display}
      </motion.div>
      <div className="pb-1 text-sm text-zinc-300">{suffix}</div>
    </div>
  );
}
