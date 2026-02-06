import React, { useRef } from "react";
import { motion } from "framer-motion";
import useMagnetic from "../../hooks/useMagnetic.js";

/**
 * Premium magnetic button:
 * - Subtle cursor pull (no gimmicks)
 * - Smooth spring back
 * - Works with anchor links for Netlify-ready templates
 */
export default function MagneticButton({
  children,
  href = "#",
  onClick,
  size = "md", // sm | md | lg
  full = false,
}) {
  const ref = useRef(null);
  const { x, y, onMouseMove, onMouseLeave } = useMagnetic(ref, {
    strength: 0.22,
  });

  const sizes = {
    sm: "px-4 py-2 text-sm rounded-xl",
    md: "px-5 py-3 text-sm rounded-2xl",
    lg: "px-6 py-3.5 text-sm rounded-2xl",
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ x, y }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 320, damping: 22, mass: 0.6 }}
      className={[
        "group relative inline-flex select-none items-center justify-center font-medium",
        "bg-white text-zinc-950",
        "shadow-soft hover:shadow-lift",
        "transition-shadow",
        "focus-visible:outline-none",
        sizes[size] || sizes.md,
        full ? "w-full" : "",
      ].join(" ")}
      aria-label={typeof children === "string" ? children : "Button"}
    >
      {/* subtle sheen */}
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
        <span className="absolute -left-1/2 top-0 h-full w-[140%] -skew-x-12 bg-gradient-to-r from-white/0 via-white/35 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </span>

      {/* inner border */}
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-black/10" />

      <span className="relative z-10">{children}</span>
    </motion.a>
  );
}
