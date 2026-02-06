import React from "react";
import { motion } from "framer-motion";
import MagneticButton from "./ui/MagneticButton.jsx";
import Reveal from "./ui/Reveal.jsx";
import { content } from "../data/content.js";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="grid items-center gap-10 pb-10 pt-10 md:grid-cols-12 md:pb-16 md:pt-16">
        <div className="md:col-span-7">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border-soft bg-white/5 px-3 py-1 text-xs text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
              <span className="tracking-wide">{content.hero.eyebrow}</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-5 text-4xl font-semibold tracking-tighter2 text-premium sm:text-5xl md:text-6xl">
              {content.hero.headline}
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {content.hero.subhead}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <MagneticButton href="#contact" size="lg">
                {content.hero.ctaPrimary}
              </MagneticButton>

              <motion.a
                href="#services"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center justify-center rounded-2xl border-soft bg-white/0 px-5 py-3 text-sm font-medium text-zinc-200 hover:bg-white/5 transition"
              >
                {content.hero.ctaSecondary}
              </motion.a>
            </div>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-8 flex flex-wrap gap-2">
              {content.hero.trust.map((t) => (
                <span
                  key={t}
                  className="rounded-full border-soft bg-white/5 px-3 py-1 text-xs text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-5">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border-soft bg-white/5 shadow-soft">
              <div className="border-b border-white/10 p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-zinc-200">
                    Quick preview
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/35" />
                    <span className="h-2 w-2 rounded-full bg-white/22" />
                    <span className="h-2 w-2 rounded-full bg-white/14" />
                  </div>
                </div>
              </div>

              <div className="p-4">
                <div className="grid gap-3">
                  <div className="rounded-xl border-soft bg-zinc-950/40 p-4">
                    <div className="text-xs text-zinc-400">Built for</div>
                    <div className="mt-1 text-lg font-semibold text-zinc-100">
                      Real businesses
                    </div>
                    <div className="mt-2 text-sm text-zinc-300">
                      Clear sections, calm motion, and a strong CTA.
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border-soft bg-zinc-950/40 p-4">
                      <div className="text-xs text-zinc-400">Motion</div>
                      <div className="mt-1 text-2xl font-semibold text-zinc-100">
                        Subtle
                      </div>
                      <div className="mt-1 text-xs text-zinc-400">
                        Scroll reveals + hover polish
                      </div>
                    </div>
                    <div className="rounded-xl border-soft bg-zinc-950/40 p-4">
                      <div className="text-xs text-zinc-400">Deploy</div>
                      <div className="mt-1 text-2xl font-semibold text-zinc-100">
                        Fast
                      </div>
                      <div className="mt-1 text-xs text-zinc-400">
                        Netlify-ready build
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border-soft bg-zinc-950/40 p-4">
                    <div className="text-xs text-zinc-400">Next step</div>
                    <div className="mt-1 text-sm text-zinc-200">
                      Click “Get a quote” and send your requirements.
                    </div>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[28rem] -translate-x-1/2 rounded-full bg-white/14 blur-3xl" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
