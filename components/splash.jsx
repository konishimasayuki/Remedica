"use client";

import { useEffect, useState } from "react";

// 起動時のローディング画面（ロゴのアニメーション）
export function Splash() {
  const [phase, setPhase] = useState("show");
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const t1 = setTimeout(() => setPhase("hide"), reduce ? 300 : 1700);
    const t2 = setTimeout(() => setPhase("gone"), reduce ? 800 : 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  if (phase === "gone") return null;
  const word = ["R", "e", "M", "e2", "d", "i", "c", "a"];
  return (
    <div className={phase === "hide" ? "splash hide" : "splash"} aria-hidden="true">
      <div className="splash-mark">
        <div className="splash-tile" />
        <div className="splash-re">Re</div>
        <div className="splash-dot" />
      </div>
      <div className="splash-word">
        {word.map((c, i) => (
          <span key={c} className={i < 2 ? "blue" : ""} style={{ animationDelay: `${0.5 + i * 0.05}s` }}>
            {c[0]}
          </span>
        ))}
      </div>
      <div className="splash-bar">
        <i />
      </div>
      <div className="splash-tag">USED MEDICAL EQUIPMENT MARKETPLACE</div>
    </div>
  );
}
