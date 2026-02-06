import React, { useMemo, useState } from "react";
import Reveal from "./ui/Reveal.jsx";
import MagneticButton from "./ui/MagneticButton.jsx";
import SuccessToast from "./SuccessToast.jsx";
import { content } from "../data/content.js";

export default function LeadForm() {
  const formName = "contact";
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [toastOpen, setToastOpen] = useState(false);

  const initial = useMemo(
    () => ({
      name: "",
      email: "",
      company: "",
      message: "",
      botField: "",
    }),
    []
  );

  const [values, setValues] = useState(initial);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const encode = (data) =>
    Object.keys(data)
      .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
      .join("&");

  const onSubmit = async (e) => {
    e.preventDefault();

    // Honeypot
    if (values.botField) {
      setStatus("sent");
      setToastOpen(true);
      setValues(initial);
      return;
    }

    try {
      setStatus("sending");

      const body = encode({
        "form-name": formName,
        ...values,
      });

      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("sent");
      setToastOpen(true);
      setValues(initial);
    } catch {
      setStatus("error");
      setToastOpen(true);
    }
  };

  return (
    <>
      <section id="contact" className="scroll-mt-24 py-10 md:py-14">
        <Reveal>
          <div className="rounded-2xl border-soft bg-white/5 p-6 shadow-soft md:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest text-zinc-400">
                  {content.lead.kicker}
                </div>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                  {content.lead.title}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
                  {content.lead.subhead}
                </p>
              </div>

              <div className="mt-2 text-xs text-zinc-400 sm:text-right">
                <div className="rounded-xl border-soft bg-zinc-950/40 px-3 py-2">
                  Response time: usually within 24 hours
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <form
                  name={formName}
                  method="POST"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={onSubmit}
                  className="grid gap-3"
                >
                  <input type="hidden" name="form-name" value={formName} />

                  <p className="hidden">
                    <label>
                      Don’t fill this out:
                      <input
                        name="bot-field"
                        value={values.botField}
                        onChange={onChange}
                      />
                    </label>
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field
                      label="Your name"
                      name="name"
                      value={values.name}
                      onChange={onChange}
                      placeholder={content.lead.placeholders.name}
                      required
                    />
                    <Field
                      label="Email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={onChange}
                      placeholder={content.lead.placeholders.email}
                      required
                    />
                  </div>

                  <Field
                    label="Business name (optional)"
                    name="company"
                    value={values.company}
                    onChange={onChange}
                    placeholder={content.lead.placeholders.company}
                  />

                  <div className="grid gap-1.5">
                    <label className="text-xs text-zinc-300">Message</label>
                    <textarea
                      name="message"
                      value={values.message}
                      onChange={onChange}
                      placeholder={content.lead.placeholders.message}
                      required
                      rows={5}
                      className="rounded-2xl border-soft bg-zinc-950/40 px-3 py-3 text-sm text-zinc-100 outline-none focus:ring-2 focus:ring-white/15 resize-none"
                    />
                    <div className="text-[11px] text-zinc-500">
                      {content.lead.note}
                    </div>
                  </div>

                  <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-xs text-zinc-500">
                      Prefer quick context? Mention your goal + timeline.
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href="#services"
                        className="rounded-2xl border-soft bg-white/0 px-4 py-2 text-sm text-zinc-200 hover:bg-white/5 transition"
                      >
                        Services
                      </a>

                      <button type="submit" className="contents">
                        <MagneticButton href="#contact" size="md">
                          {status === "sending" ? "Sending..." : "Send message"}
                        </MagneticButton>
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              <div className="md:col-span-5">
                <div className="rounded-2xl border-soft bg-zinc-950/40 p-5">
                  <div className="text-sm font-semibold text-zinc-100">
                    What to include
                  </div>
                  <div className="mt-2 space-y-2 text-sm text-zinc-300">
                    <Item text="Your business type and target customers" />
                    <Item text="What you want the website to achieve (leads, bookings, credibility)" />
                    <Item text="Any reference sites you like (optional)" />
                  </div>

                  <div className="mt-5 rounded-2xl border-soft bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-widest text-zinc-400">
                      Next steps
                    </div>
                    <div className="mt-2 text-sm text-zinc-300 leading-relaxed">
                      I’ll review your message, reply with a plan, and share a
                      timeline + quote.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <SuccessToast
        open={toastOpen}
        onClose={() => setToastOpen(false)}
        title={status === "error" ? "Couldn’t send" : "Message sent"}
        message={
          status === "error"
            ? "Something blocked the submission. Try again in a moment."
            : "Thanks — I’ll reply with next steps."
        }
      />
    </>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}) {
  return (
    <div className="grid gap-1.5">
      <label className="text-xs text-zinc-300">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="h-11 rounded-2xl border-soft bg-zinc-950/40 px-3 text-sm text-zinc-100 outline-none focus:ring-2 focus:ring-white/15"
      />
    </div>
  );
}

function Item({ text }) {
  return (
    <div className="flex gap-2">
      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/70" />
      <span className="leading-relaxed">{text}</span>
    </div>
  );
}
