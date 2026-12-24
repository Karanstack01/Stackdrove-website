"use client";

import { useRef } from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  tone?: "light" | "dark" | "panel-dark";
  hoverLift?: boolean;
  className?: string;
}

export function SpotlightCard({
  children,
  tone = "light",
  hoverLift = true,
  className = "",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  const surfaceClass =
    tone === "panel-dark"
      ? "glass-panel-dark spotlight-surface spotlight-dark"
      : tone === "dark"
      ? `glass-dark ${hoverLift ? "glass-dark-hover" : ""} spotlight-surface spotlight-dark`
      : `glass-light ${hoverLift ? "glass-light-hover" : ""} spotlight-surface spotlight-light`;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`${surfaceClass} ${className}`}
    >
      <div className="relative z-[2] h-full">{children}</div>
    </div>
  );
}
