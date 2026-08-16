import { useMemo } from "react";

export default function Atmosphere() {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        left: `${(i * 37 + 11) % 100}%`,
        bottom: `${(i * 53 + 7) % 90}%`,
        size: 2 + ((i * 7) % 4),
        duration: `${9 + ((i * 3) % 7)}s`,
        delay: `${(i % 9) * 1.3}s`,
      })),
    []
  );

  return (
    <>
      <div className="bg-grid" />
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="particles">
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: p.left,
              bottom: p.bottom,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>
    </>
  );
}