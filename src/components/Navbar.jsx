import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import MagneticButton from "./ui/MagneticButton.jsx";
import { content } from "../data/content.js";

const container = {
  hidden: { y: -10, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] },
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      variants={container}
      initial="hidden"
      animate="show"
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={[
            "mt-3 flex items-center justify-between rounded-2xl px-4 py-3",
            "border-soft bg-zinc-950/55 backdrop-blur-md",
            scrolled ? "shadow-soft" : "",
          ].join(" ")}
        >
          <a href="#" className="group inline-flex items-center gap-2">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl border-soft bg-white/5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/90" />
              <span className="absolute inset-0 rounded-xl ring-1 ring-white/10 group-hover:ring-white/18 transition" />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">
                {content.brand.name}
              </div>
              <div className="text-[11px] text-zinc-400">
                {content.brand.tagline}
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {content.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-zinc-300 hover:text-white transition"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <MagneticButton href="#contact" size="sm">
            Get a quote
          </MagneticButton>
        </div>
      </div>
    </motion.header>
  );
}
