import { useMemo } from "react";

/**
 * Flying bats — silhouettes drifting across the screen with flapping wings.
 * Pure CSS — non-interactive, low opacity background ambience.
 */
const FlyingBats = ({ count = 6 }: { count?: number }) => {
  const bats = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        top: `${Math.random() * 60 + 5}%`,
        duration: `${22 + Math.random() * 18}s`,
        delay: `${i * 4 + Math.random() * 6}s`,
        scale: 0.5 + Math.random() * 0.7,
      })),
    [count]
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {bats.map((b) => (
        <div
          key={b.id}
          className="absolute animate-bat-fly"
          style={{
            top: b.top,
            animationDuration: b.duration,
            animationDelay: b.delay,
            transform: `scale(${b.scale})`,
          }}
        >
          <svg width="44" height="22" viewBox="0 0 44 22" className="opacity-60">
            <g fill="hsl(var(--ink))" stroke="hsl(var(--gold) / 0.4)" strokeWidth="0.4">
              {/* body */}
              <ellipse cx="22" cy="12" rx="3" ry="4" />
              {/* head */}
              <circle cx="22" cy="7" r="2" />
              {/* ears */}
              <polygon points="20,5 21,2 22,5" />
              <polygon points="22,5 23,2 24,5" />
              {/* wings — flapping via group */}
              <g style={{ transformOrigin: "22px 12px" }} className="animate-wing-flap">
                <path d="M22 12 L8 6 L4 14 L10 13 L6 18 L14 15 L22 14 Z" />
                <path d="M22 12 L36 6 L40 14 L34 13 L38 18 L30 15 L22 14 Z" />
              </g>
            </g>
          </svg>
        </div>
      ))}
    </div>
  );
};

export default FlyingBats;
