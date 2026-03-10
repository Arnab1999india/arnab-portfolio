import React from "react";
import { motion, type Variants } from "framer-motion";

const stagger: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// ─────────────────────────────────────────────
// PROJECT DATA — add new projects here easily
// ─────────────────────────────────────────────
type Project = {
  title: string;
  role: string;
  description: string;
  stack: string[];
  color: string;
  icon: string;
  github: string | null; // null = hide GitHub link
  live: string | null; // null = hide Live link
};

const projects: Project[] = [
  {
    title: "FeedSense.ai",
    role: "Full-Stack / Fintech",
    description:
      "Built the UI and backend for FeedSense.ai — a platform that visualizes live trade results from fully automated intraday trading models running on a per-minute basis in the Indian stock market (Nifty Futures, HDFC, Reliance). Integrated real-time data feeds with a responsive dashboard for trade signal monitoring.",
    stack: ["NestJS", "PostgreSQL", "React", "Node.js", "REST APIs"],
    color: "#38bdf8",
    icon: "📊",
    github: null, // private/work project
    live: "https://feedsense.ai",
  },
  {
    title: "Bazaar — E-Commerce Platform",
    role: "Backend / Architecture",
    description:
      "Production-grade e-commerce backend with JWT & Google OAuth 2.0 authentication, Cloudinary media management, and a complete order workflow including cart, wishlist, reviews, and ratings — fully documented with Swagger.",
    stack: [
      "NestJS",
      "PostgreSQL",
      "JWT",
      "Google OAuth",
      "Cloudinary",
      "Swagger",
    ],
    color: "#22c55e",
    icon: "🛒",
    github: "YOUR_BAZAAR_GITHUB_URL", // 🔗 replace with actual URL
    live: null,
  },
  {
    title: "Stock Market Chatbot",
    role: "AI / Backend",
    description:
      "AI-powered conversational chatbot for real-time stock price queries, trend analysis, and market insights. Integrated external REST APIs for intraday and historical data, with a Streamlit interface for interactive user sessions.",
    stack: ["Python", "FastAPI", "LangChain", "Streamlit"],
    color: "#f97316",
    icon: "🤖",
    github: "YOUR_CHATBOT_GITHUB_URL", // 🔗 replace with actual URL
    live: null,
  },
  // ── add future projects below this line ──
];

// ─────────────────────────────────────────────
// LINK BUTTON — reusable for GitHub + Live
// ─────────────────────────────────────────────
const LinkButton: React.FC<{
  href: string;
  label: string;
  color: string;
}> = ({ href, label, color }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full transition-all duration-200 hover:scale-105"
    style={{
      background: `${color}15`,
      border: `1px solid ${color}40`,
      color: color,
    }}
  >
    {label}
    <span className="text-[10px]">↗</span>
  </a>
);

// ─────────────────────────────────────────────
// MAIN SECTION
// ─────────────────────────────────────────────
const PortfolioSection: React.FC = () => {
  return (
    <section
      id="portfolio"
      className="max-w-5xl mx-auto space-y-8 md:space-y-10"
      aria-label="Arnab Adak Portfolio"
    >
      {/* ── Header ── */}
      <motion.div
        variants={item}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
      >
        <div>
          <div className="mb-3">
            <span className="tag">Selected Work</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold">
            Featured{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #22c55e 0%, #38bdf8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Projects
            </span>
          </h2>
          <p className="mt-2 text-sm md:text-base text-slate-400 max-w-lg">
            Fintech automation, AI integration, and production-grade backends —
            built for real users in real markets.
          </p>
        </div>
        <p className="text-xs text-slate-500 font-mono shrink-0">
          <span className="text-accent">tip:</span> hover cards for 3D tilt
        </p>
      </motion.div>

      {/* ── Project Cards Grid ── */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {projects.map((project) => (
          <motion.article
            key={project.title}
            variants={item}
            whileHover={{
              y: -6,
              rotateX: -3,
              rotateY: 3,
              scale: 1.01,
              transition: { type: "spring", stiffness: 260, damping: 22 },
            }}
            className="relative glass-card rounded-3xl p-5 md:p-6 overflow-hidden group cursor-default flex flex-col"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Color glow blob */}
            <div
              className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none"
              style={{ background: project.color }}
            />

            {/* Hover border ring */}
            <div
              className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ boxShadow: `inset 0 0 0 1px ${project.color}35` }}
            />

            <div className="relative z-10 flex flex-col flex-1 space-y-3">
              {/* ── Icon + Title + Role badge ── */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{project.icon}</span>
                  <h3 className="text-base md:text-lg font-semibold leading-tight">
                    {project.title}
                  </h3>
                </div>
                <span
                  className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                  style={{
                    background: `${project.color}18`,
                    border: `1px solid ${project.color}45`,
                    color: project.color,
                  }}
                >
                  {project.role}
                </span>
              </div>

              {/* ── Description ── */}
              <p className="text-sm text-slate-400 leading-relaxed flex-1">
                {project.description}
              </p>

              {/* ── Tech stack pills ── */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.stack.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-0.5 rounded-full font-medium"
                    style={{
                      background: `${project.color}12`,
                      border: `1px solid ${project.color}30`,
                      color: project.color,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* ── Links row — only renders if at least one link exists ── */}
              {(project.github || project.live) && (
                <div className="flex items-center gap-2 pt-2 border-t border-slate-700/40">
                  {project.github && !project.github.startsWith("YOUR_") && (
                    <LinkButton
                      href={project.github}
                      label="GitHub"
                      color={project.color}
                    />
                  )}
                  {project.live && (
                    <LinkButton
                      href={project.live}
                      label="Live"
                      color={project.color}
                    />
                  )}
                </div>
              )}
            </div>

            {/* Bottom gradient fade */}
            <div
              className="absolute inset-x-0 bottom-0 h-16 pointer-events-none rounded-b-3xl"
              style={{
                background: `linear-gradient(to top, ${project.color}10, transparent)`,
              }}
            />
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
};

export default PortfolioSection;
