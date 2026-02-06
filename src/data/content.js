export const content = {
  brand: {
    name: "Aurum Studio",
    tagline: "Web experiences that feel simple, fast, and premium.",
  },

  nav: [
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Highlights", href: "#highlights" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    eyebrow: "WEBSITES • UI • MOTION",
    headline: "A clean website that feels premium—without feeling heavy.",
    subhead:
      "I design and build modern websites for businesses that want a strong first impression and a smoother user experience. Clear layout, calm motion, and a structure that’s easy to grow.",
    ctaPrimary: "Get a quote",
    ctaSecondary: "View services",
    trust: ["Mobile-first", "Fast loading", "Easy to maintain"],
  },

  services: {
    title: "What I help businesses with",
    desc:
      "A small set of services done properly—focused on clarity, conversion, and a premium finish.",
    items: [
      {
        title: "Business websites",
        desc: "Simple, well-structured pages that explain your offer clearly and build trust fast.",
      },
      {
        title: "Landing pages",
        desc: "High-converting one-pagers built around a single goal and a strong call-to-action.",
      },
      {
        title: "UI polish + motion",
        desc: "Subtle animations that guide attention and make the experience feel refined.",
      },
    ],
  },

  process: {
    title: "A straightforward process",
    steps: [
      {
        title: "1) Quick brief",
        desc: "You share your business, what you’re offering, and what success looks like for this site.",
      },
      {
        title: "2) First version",
        desc: "I build a clean layout with the right sections, then add motion and interaction polish.",
      },
      {
        title: "3) Final pass",
        desc: "We refine details—spacing, copy, responsiveness—and ship a ready-to-launch build.",
      },
    ],
  },

  highlights: {
    title: "Details that make it feel expensive",
    stats: [
      { label: "Typical delivery", value: 3, suffix: " days" },
      { label: "Performance focus", value: 95, suffix: "+" },
      { label: "Responsive quality", value: 100, suffix: "%" },
    ],
    note:
      "Clean typography, predictable layout, and motion used only where it improves understanding.",
  },

  contact: {
    // Optional if you later switch to WhatsApp/mailto flow
    whatsappNumber: "923001234567", // change to yours (no +)
    emailTo: "hello@example.com",
  },

  lead: {
    kicker: "Contact",
    title: "Tell me what you need",
    subhead:
      "Share a short message about your business and what you want the website to achieve. I’ll reply with a quote and timeline.",
    note:
      "Tip: Include your industry + what matters most (calls, bookings, leads, credibility, etc.).",
    placeholders: {
      name: "Your name",
      email: "Your email",
      company: "Business name (optional)",
      message: "What do you do, and what should the website help you achieve?",
    },
  },

  footer: {
    note: "Designed for clarity. Built for speed. Polished with motion.",
  },
};
