import React from "react";
import { motion } from "framer-motion";
import MagneticButton from "./ui/MagneticButton.jsx";
import Reveal from "./ui/Reveal.jsx";
import { content } from "../data/content.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <Reveal>
          <div className="rounded-2xl border-soft bg-white/5 p-6 shadow-soft md:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest text-zinc-400">
                  Let’s talk
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
                  A clean site. A strong first impression.
                </h3>
                <p className="mt-2 text-sm text-zinc-300">{content.footer.note}</p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <MagneticButton href="#contact" size="md">
                  Get a quote
                </MagneticButton>
                <motion.a
                  href="#"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.2 }}
                  className="inline-flex items-center justify-center rounded-2xl border-soft bg-white/0 px-5 py-3 text-sm font-medium text-zinc-200 hover:bg-white/5 transition"
                >
                  Back to top
                </motion.a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-zinc-500">
            © {year} {content.brand.name}. All rights reserved.
          </div>
          <div className="text-xs text-zinc-500">Web • UI • Motion</div>
        </div>
      </div>
    </footer>
  );
}
