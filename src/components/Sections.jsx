import React from "react";
import Reveal from "./ui/Reveal.jsx";
import StatCounter from "./ui/StatCounter.jsx";
import MagneticButton from "./ui/MagneticButton.jsx";
import LeadForm from "./LeadForm.jsx";
import { content } from "../data/content.js";

function Card({ title, desc }) {
  return (
    <div className="group rounded-2xl border-soft bg-white/5 p-5 shadow-soft transition hover:shadow-lift">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-zinc-100">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">{desc}</p>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-xl border-soft bg-white/5">
          <div className="h-2.5 w-2.5 rounded-full bg-white/80 transition group-hover:scale-110" />
        </div>
      </div>
    </div>
  );
}

export default function Sections() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Services */}
      <section id="services" className="scroll-mt-24 py-10 md:py-14">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-zinc-400">
                Services
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                {content.services.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
                {content.services.desc}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {content.services.items.map((s, i) => (
            <Reveal key={s.title} delay={0.06 * i}>
              <Card title={s.title} desc={s.desc} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="scroll-mt-24 py-10 md:py-14">
        <Reveal>
          <div className="rounded-2xl border-soft bg-white/5 p-6 shadow-soft md:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest text-zinc-400">
                  Process
                </div>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                  {content.process.title}
                </h2>
              </div>

              <MagneticButton href="#contact" size="sm">
                Start a project
              </MagneticButton>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {content.process.steps.map((step, i) => (
                <Reveal key={step.title} delay={0.06 * i}>
                  <div className="rounded-2xl border-soft bg-zinc-950/40 p-5">
                    <div className="text-sm font-semibold text-zinc-100">
                      {step.title}
                    </div>
                    <div className="mt-2 text-sm text-zinc-300 leading-relaxed">
                      {step.desc}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Highlights */}
      <section id="highlights" className="scroll-mt-24 py-10 md:py-14">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-zinc-400">
                Highlights
              </div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                {content.highlights.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
                {content.highlights.note}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {content.highlights.stats.map((s, i) => (
            <Reveal key={s.label} delay={0.06 * i}>
              <div className="rounded-2xl border-soft bg-white/5 p-5 shadow-soft">
                <StatCounter value={s.value} suffix={s.suffix} />
                <div className="mt-2 text-xs text-zinc-400">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact (Lead Form) */}
      <LeadForm />
    </div>
  );
}
