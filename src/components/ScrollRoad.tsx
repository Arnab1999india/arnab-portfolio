import React, { useEffect, useState } from "react";

const ScrollRoad: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const pct = progress * 100;

  return (
    <div className="fixed right-4 top-20 bottom-8 z-30 hidden md:flex flex-col items-center gap-2">
      {/* Percentage label */}
      <span
        className="text-[9px] font-mono text-slate-500 tabular-nums"
        style={{ transition: "color 0.3s" }}
      >
        {Math.round(pct)}%
      </span>

      {/* Track */}
      <div
        className="relative flex-1 w-[3px] rounded-full overflow-visible"
        style={{ background: "rgba(30, 41, 59, 0.8)" }}
      >
        {/* Progress fill */}
        <div
          className="absolute top-0 left-0 right-0 rounded-full transition-all duration-75"
          style={{
            height: `${pct}%`,
            background: "linear-gradient(to bottom, #38bdf8, #818cf8)",
            boxShadow: "0 0 8px rgba(56, 189, 248, 0.5)",
          }}
        />

        {/* Dashes (decorative) */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute left-1/2 -translate-x-1/2 w-[1px] h-1.5 rounded-full"
            style={{
              top: `${(i + 1) * 11.1}%`,
              background: "rgba(56, 189, 248, 0.2)",
            }}
          />
        ))}

        {/* Car / indicator */}
        <div
          className="absolute left-1/2 -translate-x-1/2 transition-all duration-75"
          style={{ top: `calc(${pct}% - 10px)` }}
        >
          <div
            className="h-5 w-5 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #38bdf8, #818cf8)",
              boxShadow: "0 0 14px rgba(56, 189, 248, 0.9), 0 0 28px rgba(56, 189, 248, 0.4)",
            }}
          >
            <span className="text-[9px]">◆</span>
          </div>
        </div>
      </div>

      {/* Bottom label */}
      <span className="text-[9px] font-mono text-slate-600">end</span>
    </div>
  );
};

export default ScrollRoad;
