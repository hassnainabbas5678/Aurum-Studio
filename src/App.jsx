import React from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Sections from "./components/Sections.jsx";
import Footer from "./components/Footer.jsx";
import useLenis from "./hooks/useLenis.js";

export default function App() {
  // Optional smooth scrolling (kept isolated in a hook)
  useLenis();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(80rem_40rem_at_20%_-10%,rgba(255,255,255,0.10),transparent_60%),radial-gradient(60rem_30rem_at_90%_10%,rgba(255,255,255,0.08),transparent_55%),radial-gradient(70rem_35rem_at_55%_90%,rgba(255,255,255,0.06),transparent_55%)]" />
        <div className="absolute inset-0 noise" />
      </div>

      <Navbar />
      <main className="pt-20">
        <Hero />
        <Sections />
      </main>
      <Footer />
    </div>
  );
}
