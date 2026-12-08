import React from "react";

const FLAKES = Array.from({ length: 46 }).map((_, i) => ({
  left: (i * 7.3) % 100,
  size: 5 + (i % 4) * 3,
  delay: -((i % 11) * 1.7),
  duration: 10 + (i % 6) * 2.5,
  opacity: 0.35 + (i % 3) * 0.2,
  drift: i % 2 === 0 ? 1 : -1,
}));

export default function Snowfall() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className="absolute top-0 rounded-full bg-white"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            boxShadow: "0 0 6px rgba(255,255,255,0.95)",
            animation: `snow-fall ${flake.duration}s linear ${flake.delay}s infinite`,
            "--drift": `${flake.drift * 26}px`,
          }}
        />
      ))}
    </div>
  );
}