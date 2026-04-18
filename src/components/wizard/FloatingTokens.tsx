import { useMemo } from "react";

const ICONS = ["📖", "🦉", "⚡", "🪄", "✦", "🕯️", "🔮"];

/** Floating wizardly emoji drifting upwards in the background. */
const FloatingTokens = ({ count = 10 }: { count?: number }) => {
  const tokens = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 95}%`,
        duration: `${16 + Math.random() * 14}s`,
        delay: `${i * 2 + Math.random() * 8}s`,
        size: `${0.9 + Math.random() * 0.8}rem`,
        icon: ICONS[Math.floor(Math.random() * ICONS.length)],
      })),
    [count]
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {tokens.map((t) => (
        <span
          key={t.id}
          className="absolute animate-float-book"
          style={{
            left: t.left,
            bottom: 0,
            fontSize: t.size,
            animationDuration: t.duration,
            animationDelay: t.delay,
            opacity: 0.18,
          }}
        >
          {t.icon}
        </span>
      ))}
    </div>
  );
};

export default FloatingTokens;
