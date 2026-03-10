import React, { useEffect, useState } from "react";
import ThreeHero from "./components/ThreeHero";
import ResumeSection from "./components/ResumeSection";
import PortfolioSection from "./components/PortfolioSection";
import ScrollRoad from "./components/ScrollRoad";

/* ── Animated hero badge ──────────────────────────────────────────────────── */
const HeroBadge: React.FC = () => {
  const roles = [
    "Software Developer",
    "Backend Engineer",
    "UI Craftsman",
    "Full-Stack Builder",
  ];
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % roles.length);
        setFade(true);
      }, 300);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="transition-opacity duration-300"
      style={{ opacity: fade ? 1 : 0 }}
    >
      <span className="tag">{roles[index]}</span>
    </div>
  );
};

/* ── Animated stat counter ────────────────────────────────────────────────── */
const StatItem: React.FC<{ value: string; label: string }> = ({
  value,
  label,
}) => (
  <div className="text-center">
    <p className="text-xl md:text-2xl font-bold text-accent font-mono">
      {value}
    </p>
    <p className="text-xs text-slate-400 mt-0.5">{label}</p>
  </div>
);

/* ── App ──────────────────────────────────────────────────────────────────── */
const App: React.FC = () => {
  return (
    <div className="relative min-h-screen text-slate-50 font-sans">
      {/* 3D hero canvas — fixed behind everything */}
      <ThreeHero />

      {/* Subtle ambient glow behind hero text */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
        aria-hidden
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 blur-3xl animate-glow-pulse"
          style={{
            background:
              "radial-gradient(ellipse at center, #38bdf880 0%, #818cf840 40%, transparent 70%)",
          }}
        />
      </div>

      {/* Scroll progress indicator */}
      <ScrollRoad />

      {/* ── Navigation ─────────────────────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-5 py-3.5 md:px-10 backdrop-blur-xl border-b"
        style={{
          background: "rgba(2, 6, 23, 0.75)",
          borderBottomColor: "rgba(56, 189, 248, 0.12)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className="h-8 w-8 rounded-xl flex items-center justify-center text-xs font-bold font-mono neon-border"
            style={{ background: "rgba(56, 189, 248, 0.1)", color: "#38bdf8" }}
          >
            AA
          </div>
          <span className="font-mono text-xs text-slate-400 hidden sm:block">
            arnab.adak<span className="text-accent">.dev</span>
          </span>
        </div>

        {/* Nav links */}
        <nav className="flex items-center gap-1 md:gap-2">
          {[
            { href: "#resume", label: "Resume" },
            { href: "#portfolio", label: "Portfolio" },
            { href: "#contact", label: "Contact" },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="px-3 py-1.5 rounded-lg text-xs md:text-sm text-slate-400 hover:text-accent hover:bg-accent/8 transition-all duration-200 font-medium"
            >
              {label}
            </a>
          ))}
          <a
            href="https://github.com/Arnab1999india"
            target="_blank"
            rel="noreferrer"
            className="ml-2 px-3 py-1.5 rounded-lg text-xs md:text-sm font-semibold neon-border text-accent hover:bg-accent hover:text-slate-950 transition-all duration-200"
          >
            GitHub ↗
          </a>
        </nav>
      </header>

      {/* ── Main content ─────────────────────────────────────────────────────── */}
      <main
        id="scroll-root"
        className="relative z-10 pt-28 pb-24 px-4 md:px-10 space-y-24 md:space-y-32"
      >
        {/* ── Hero section ─────────────────────────────────────────────────── */}
        <section className="max-w-5xl mx-auto min-h-[55vh] flex flex-col justify-center">
          {/* Role badge */}
          <div
            className="mb-5 animate-fade-up"
            style={{
              animationDelay: "0.1s",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            <HeroBadge />
          </div>

          {/* Name */}
          <h1
            className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-none animate-fade-up"
            style={{
              animationDelay: "0.25s",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            Arnab <span className="text-gradient-animated">Adak</span>
          </h1>

          {/* Tagline */}
          <p
            className="mt-4 md:mt-5 text-base md:text-lg text-slate-400 max-w-xl leading-relaxed animate-fade-up"
            style={{
              animationDelay: "0.4s",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            Building scalable backends, clean UIs, and AI-powered tools —
            specializing in{" "}
            <span className="text-slate-200 font-medium">Angular</span>,{" "}
            <span className="text-slate-200 font-medium">React</span>,{" "}
            <span className="text-slate-200 font-medium">Node.js</span>,
            <span className="text-slate-200 font-medium">NestJS</span>, and{" "}
            <span className="text-slate-200 font-medium">Python</span>.
          </p>

          {/* CTAs */}
          <div
            className="mt-7 flex flex-wrap gap-3 animate-fade-up"
            style={{
              animationDelay: "0.55s",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            <a
              href="#resume"
              className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-accent/10 px-5 py-2.5 text-sm font-semibold text-accent backdrop-blur-md hover:bg-accent hover:text-slate-950 transition-all duration-200 shadow-glass"
            >
              View Resume <span>↓</span>
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-300 backdrop-blur-md hover:border-accent/40 hover:text-accent transition-all duration-200"
            >
              See Projects <span>→</span>
            </a>
          </div>

          {/* Stats row */}
          <div
            className="mt-10 flex gap-8 animate-fade-up"
            style={{
              animationDelay: "0.7s",
              opacity: 0,
              animationFillMode: "forwards",
            }}
          >
            <StatItem value="3+" label="Years Exp." />
            <div className="w-px bg-slate-700/60" />
            <StatItem value="9+" label="Projects" />
            <div className="w-px bg-slate-700/60" />
            <StatItem value="10+" label="Tech Stack" />
          </div>
        </section>

        {/* Resume section */}
        <ResumeSection />

        {/* Portfolio section */}
        <PortfolioSection />

        {/* ── Contact / Footer ────────────────────────────────────────────── */}
        <footer
          id="contact"
          className="max-w-5xl mx-auto glass-card rounded-3xl p-7 md:p-10"
        >
          {/* Decorative top strip */}
          <div
            className="h-1 w-16 rounded-full mb-6"
            style={{ background: "linear-gradient(90deg, #38bdf8, #818cf8)" }}
          />

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <h2 className="text-2xl md:text-3xl font-semibold">
                Let's build something{" "}
                <span className="text-gradient">great</span> together.
              </h2>
              <p className="text-sm md:text-base text-slate-400">
                Open to backend, full-stack, and UI engineering roles —
                especially where performance, clean UX, and modern web tech
                intersect.
              </p>

              <a
                href="mailto:adakarnab10@gmail.com"
                className="inline-block text-base md:text-lg font-mono text-accent hover:underline underline-offset-4 transition-colors"
              >
                adakarnab10@gmail.com ↗
              </a>
            </div>

            {/* Social links */}
            <div className="flex flex-col gap-3">
              {[
                {
                  href: "https://github.com/Arnab1999india",
                  label: "GitHub",
                  icon: "⌥",
                },
                {
                  href: "https://www.linkedin.com/in/arnab-adak-265384196",
                  label: "LinkedIn",
                  icon: "◈",
                },
                {
                  href: "mailto:adakarnab10@gmail.com",
                  label: "Email",
                  icon: "✉",
                },
              ].map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-accent transition-colors group"
                >
                  <span className="text-accent opacity-70 group-hover:opacity-100 transition-opacity">
                    {icon}
                  </span>
                  {label}
                  <span className="text-xs opacity-0 group-hover:opacity-60 transition-opacity ml-1">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-8 pt-5 border-t border-slate-700/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-600">
            <span>
              © {new Date().getFullYear()} Arnab Adak. All rights reserved.
            </span>
            <span className="font-mono">
              Built with React · Three.js · Tailwind CSS
            </span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
