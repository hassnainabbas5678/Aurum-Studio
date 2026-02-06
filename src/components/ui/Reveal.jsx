import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Scroll reveal wrapper
 * - Clean, calm entrance animations
 * - Uses viewport once by default to avoid repeat noise
 */
export default function Reveal({
  children,
  delay = 0,
  y = 14,
  once = true,
}) {
  const reduce = useReducedMotion();

  const variants = useMemo(() => {
    if (reduce) {
      return {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.2 } },
      };
    }

    return {
      hidden: { opacity: 0, y },
      show: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.6,
          ease: [0.2, 0.8, 0.2, 1],
          delay,
        },
      },
    };
  }, [reduce, y, delay]);

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "0px 0px -120px 0px" }}
    >
      {children}
    </motion.div>
  );
}
