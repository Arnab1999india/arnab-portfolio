import React from "react";
import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const summaryItems: React.ReactNode[] = [
  <>
    <strong className="text-white font-semibold">3+ years</strong> building{" "}
    <strong className="text-accent font-semibold">
      backend-heavy, full-stack applications
    </strong>{" "}
    across <strong className="text-white font-semibold">finance</strong> and{" "}
    <strong className="text-white font-semibold">e-commerce</strong> domains.
  </>,
  <>
    Expert in{" "}
    <strong className="text-accent font-semibold">
      NestJS, PostgreSQL, Node.js
    </strong>
    , and <strong className="text-accent font-semibold">Python</strong>;
    proficient in <strong className="text-white font-semibold">React</strong>,{" "}
    <strong className="text-white font-semibold">Angular</strong>, and{" "}
    <strong className="text-white font-semibold">RxJS / NgRx</strong>.
  </>,
  <>
    Proven track record of reducing{" "}
    <strong className="text-accent font-semibold">API latency by 30%</strong>{" "}
    and improving{" "}
    <strong className="text-accent font-semibold">
      UI response time by 20%
    </strong>{" "}
    through targeted optimizations and state management.
  </>,
  <>
    Hands-on with{" "}
    <strong className="text-accent font-semibold">AI/LLM integration</strong>{" "}
    using{" "}
    <strong className="text-white font-semibold">LangChain, LangGraph</strong>,
    and <strong className="text-white font-semibold">RAG pipelines</strong> —
    built on <strong className="text-white font-semibold">FastAPI</strong> and{" "}
    <strong className="text-white font-semibold">Streamlit</strong>.
  </>,
  <>
    Delivered{" "}
    <strong className="text-accent font-semibold">
      secure authentication systems
    </strong>{" "}
    (JWT, Google OAuth), custom{" "}
    <strong className="text-white font-semibold">Angular directives</strong>,
    and production-grade{" "}
    <strong className="text-white font-semibold">REST APIs</strong> aligned with
    compliance requirements.
  </>,
];
const experience = [
  {
    role: "Web Developer",
    company: "Mass Software Solutions Pvt. Ltd.",
    location: "Kolkata, India",
    period: "Jul 2024 – Mar 2026",
    type: "Full-Time",
    color: "#38bdf8",
    bullets: [
      "Optimized API integration with RxJS, improving dynamic data rendering and reducing UI response time by 20%.",
      "Implemented field-level validations, dynamic forms, and conditional logic, enhancing personalized user experience.",
      "Built custom Angular directives to standardize form behavior across components, reducing redundant code.",
      "Integrated NgRx state management, improving application performance and reducing load times by 15%.",
      "Developed secure and responsive login and registration modules, ensuring seamless authentication.",
    ],
    stack: [
      "Angular",
      "NgRx",
      "RxJS",
      "TypeScript",
      "Node.js",
      "Angular Material UI",
    ],
  },
  {
    role: "Software Developer",
    company: "Vista Intelligence Pvt. Ltd.",
    location: "Kolkata, India",
    period: "Sep 2022 – Jan 2024",
    type: "Full-Time",
    color: "#a855f7",
    bullets: [
      "Designed and deployed REST APIs for intraday and multiday trading models, reducing trade execution time by 30%.",
      "Built APIs for Nifty Futures, HDFC Bank, and Reliance equity models using NestJS and PostgreSQL, enabling real-time data access.",
      "Collaborated with financial analysts and traders, ensuring APIs aligned with business and compliance requirements.",
      "Optimized PostgreSQL integration, improving query performance and reporting efficiency.",
      "Developed a React-based web application to display live stock data, improving decision-making speed.",
    ],
    stack: [
      "NestJS",
      "PostgreSQL",
      "React",
      "Node.js",
      "TypeScript",
      "REST APIs",
      "Python",
      "Pandas",
      "Numpy",
    ],
  },
];
const skills = [
  {
    category: "Languages",
    color: "#38bdf8",
    items: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Frameworks & Libraries",
    color: "#22c55e",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "React",
      "Angular",
      "FastAPI",
      "LangChain",
      "LangGraph",
      "Pandas",
      "NumPy",
    ],
  },
  {
    category: "Databases",
    color: "#f59e0b",
    items: ["PostgreSQL", "MongoDB", "SQL Design", "Data Modeling"],
  },
  {
    category: "Web Development",
    color: "#e879f9",
    items: ["HTML5", "CSS", "Tailwind CSS"],
  },
  {
    category: "Tools & Platforms",
    color: "#f97316",
    items: ["Git", "GitLab", "VSCode", "DBeaver", "Swagger", "Cloudinary"],
  },
  {
    category: "Auth & Security",
    color: "#ef4444",
    items: ["JWT", "OAuth 2.0", "Rate Limiting", "Role-Based Access"],
  },
  {
    category: "Scraping & Automation",
    color: "#6366f1",
    items: ["Selenium", "Beautiful Soup"],
  },
  {
    category: "AI Tools",
    color: "#a855f7",
    items: ["ChatGPT", "Gemini", "Blackbox AI"],
  },
];

const education = [
  {
    degree: "Master of Computer Applications",
    short: "MCA",
    institution: "Dr. B.C. Roy Engineering College",
    location: "Durgapur, WB",
    period: "2020 – 2022",
    color: "#a855f7",
  },
  {
    degree: "Bachelor of Computer Applications",
    short: "BCA",
    institution: "Dr. B.C. Roy Engineering College",
    location: "Durgapur, WB",
    period: "2017 – 2020",
    color: "#38bdf8",
  },
];
/* ── Component ──────────────────────────────────────────────────────────────── */
const ResumeSection: React.FC = () => {
  return (
    <section
      id="resume"
      className="max-w-5xl mx-auto space-y-8 md:space-y-10"
      aria-label="Arnab Adak Resume"
    >
      {/* ─ Header card ─ */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="glass-card rounded-3xl p-6 md:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="h-20 w-20 md:h-24 md:w-24 rounded-full overflow-hidden neon-border bg-slate-900">
                <img
                  src="/profile.jpg"
                  alt="Arnab Adak"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="h-full w-full flex items-center justify-center text-2xl font-bold text-gradient bg-slate-900">
                  AA
                </div>
              </div>
              {/* Online indicator */}
              <span className="absolute bottom-1 right-1 h-3 w-3 rounded-full bg-neon-green border-2 border-slate-900 animate-pulse" />
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl md:text-3xl font-semibold">Arnab Adak</h2>
              <p className="text-sm md:text-base text-slate-300 font-medium">
                Software Developer · Backend &amp; Full-Stack · UI Engineering
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="tag">Available for hire</span>
                <span className="text-xs text-slate-400 font-mono self-center">
                  📍 Kolkata, WB · +91 9614440445 / +91 8617079490
                </span>
              </div>
            </div>
          </div>

          {/* Download */}
          <a
            href="/Arnab_SD.pdf"
            download
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-accent/60 bg-slate-900/80 px-5 py-2.5 text-xs md:text-sm font-semibold text-accent shadow-glass backdrop-blur-md hover:bg-accent hover:text-slate-950 transition-all duration-200 whitespace-nowrap"
          >
            ⬇ Download Resume PDF
          </a>
        </div>

        {/* Summary */}
        <div className="mt-6 pt-5 border-t border-slate-700/50">
          <motion.h3
            className="text-sm font-semibold text-accent uppercase tracking-wider mb-4"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            Profile Summary
          </motion.h3>

          <motion.ul
            className="space-y-3 text-sm md:text-base text-slate-300"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                  delayChildren: 0.2,
                },
              },
            }}
          >
            {summaryItems.map((item, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-2 leading-relaxed"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: "easeOut" },
                  },
                }}
              >
                <span className="text-accent mt-1 shrink-0 text-xs">▹</span>
                <span>{item}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.div>

      {/* ─ Work Experience ─ */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="space-y-5"
      >
        {/* Section Heading */}
        <motion.h3
          variants={fadeUp}
          className="text-xl md:text-2xl font-semibold flex items-center gap-3"
        >
          <span className="h-6 w-1 rounded-full bg-accent" />
          Work Experience
        </motion.h3>

        {experience.map((job) => (
          <motion.article
            key={`${job.company}-${job.period}`}
            variants={fadeUp}
            className="glass-card rounded-3xl p-5 md:p-7 group hover:border-accent/20 transition-all duration-300"
          >
            {/* ── Job Header ── */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
              <div className="space-y-1">
                {/* Role + Badge */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="timeline-dot"
                    style={{
                      background: job.color,
                      boxShadow: `0 0 10px ${job.color}90`,
                    }}
                  />
                  <h4 className="text-base md:text-lg font-semibold tracking-tight">
                    {job.role}
                  </h4>
                  <span
                    className="text-[11px] px-2 py-0.5 rounded-full font-medium"
                    style={{
                      background: `${job.color}18`,
                      border: `1px solid ${job.color}50`,
                      color: job.color,
                    }}
                  >
                    {job.type}
                  </span>
                </div>

                {/* Company + Location */}
                <div className="ml-4 flex items-center gap-1.5 flex-wrap">
                  <p className="text-sm font-medium text-slate-300">
                    {job.company}
                  </p>
                  <span className="text-slate-600 text-xs">•</span>
                  <p className="text-xs text-slate-500">{job.location}</p>
                </div>
              </div>

              {/* Period */}
              <span className="text-xs font-mono text-slate-400 shrink-0 ml-4 sm:ml-0 mt-1">
                {job.period}
              </span>
            </div>

            {/* ── Bullet Points ── */}
            <ul className="space-y-2.5 mb-5">
              {job.bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-slate-300 leading-relaxed"
                >
                  <span
                    className="mt-1 shrink-0 text-xs"
                    style={{ color: job.color }}
                  >
                    ▹
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            {/* ── Stack Pills ── */}
            <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-700/40">
              {job.stack.map((tech) => (
                <span
                  key={tech}
                  className="skill-pill text-xs px-2.5 py-1 rounded-full"
                  style={{
                    background: `${job.color}12`,
                    border: `1px solid ${job.color}35`,
                    color: job.color,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>

      {/* ─ Technical Skills ─ */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="glass-card rounded-3xl p-6 md:p-8"
      >
        <h3 className="text-xl md:text-2xl font-semibold flex items-center gap-3 mb-6">
          <span className="h-6 w-1 rounded-full bg-neon-green" />
          Technical Skills
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group) => (
            <div key={group.category} className="space-y-2">
              {/* Category label */}
              <p
                className="text-[11px] font-bold uppercase tracking-widest"
                style={{ color: group.color }}
              >
                {group.category}
              </p>

              {/* Skill pills */}
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 rounded-full font-medium transition-colors duration-200"
                    style={{
                      background: `${group.color}12`,
                      border: `1px solid ${group.color}35`,
                      color: group.color,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ─ Education ─ */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="glass-card rounded-3xl p-6 md:p-8"
      >
        <h3 className="text-xl md:text-2xl font-semibold flex items-center gap-3 mb-6">
          <span className="h-6 w-1 rounded-full bg-neon-purple" />
          Education
        </h3>

        {/* Timeline wrapper */}
        <div className="relative border-l border-slate-700/50 ml-2 space-y-7">
          {education.map((edu) => (
            <div key={edu.short} className="relative pl-7">
              {/* Timeline dot */}
              <span
                className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-slate-900"
                style={{
                  background: edu.color,
                  boxShadow: `0 0 10px ${edu.color}90`,
                }}
              />

              {/* Degree + Badge */}
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="text-base md:text-lg font-semibold tracking-tight">
                  {edu.degree}
                </h4>
                <span
                  className="text-[11px] px-2 py-0.5 rounded-full font-medium"
                  style={{
                    background: `${edu.color}18`,
                    border: `1px solid ${edu.color}50`,
                    color: edu.color,
                  }}
                >
                  {edu.short}
                </span>
              </div>

              {/* Institution + Location */}
              <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                <p className="text-sm text-slate-300 font-medium">
                  {edu.institution}
                </p>
                <span className="text-slate-600 text-xs">•</span>
                <p className="text-xs text-slate-500">{edu.location}</p>
              </div>

              {/* Period */}
              <p className="text-xs font-mono text-slate-500 mt-1">
                {edu.period}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ResumeSection;
