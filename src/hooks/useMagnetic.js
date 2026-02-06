import { useMotionValue, useSpring } from "framer-motion";

/**
 * Magnetic interaction hook
 * - Moves element slightly toward cursor position inside its bounds
 * - Smooth spring back on leave
 */
export default function useMagnetic(ref, opts = {}) {
  const strength = typeof opts.strength === "number" ? opts.strength : 0.2;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const x = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.5 });
  const y = useSpring(my, { stiffness: 260, damping: 18, mass: 0.5 });

  const onMouseMove = (e) => {
    const el = ref?.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    mx.set(px * rect.width * strength);
    my.set(py * rect.height * strength);
  };

  const onMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return { x, y, onMouseMove, onMouseLeave };
}
