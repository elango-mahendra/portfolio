import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";

interface DuelTransitionProps {
  onComplete: () => void;
}

/**
 * Cinematic Harry vs Voldemort wand duel transition.
 *
 * Beats (≈ 4.8s total):
 *  0.0  Black void + thunder flash
 *  0.4  Two silhouettes slide in from opposite sides
 *  0.9  Wands raise — "EXPELLIARMUS!" (gold) vs "AVADA KEDAVRA!" (green)
 *  1.4  Beams collide → Priori Incantatem golden orb expands
 *  2.4  Voldemort shatters into black smoke
 *  3.0  Harry's wand lifts, golden shockwave fills screen
 *  3.8  White-out → fade to portfolio
 */
const DuelTransition = ({ onComplete }: DuelTransitionProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const harryRef = useRef<HTMLDivElement>(null);
  const voldRef = useRef<HTMLDivElement>(null);
  const harryBeamRef = useRef<HTMLDivElement>(null);
  const voldBeamRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const orbCoreRef = useRef<HTMLDivElement>(null);
  const shockwaveRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const whiteoutRef = useRef<HTMLDivElement>(null);
  const lightningRef = useRef<SVGSVGElement>(null);

  const [spell, setSpell] = useState<"" | "harry" | "vold">("");

  // Sparks orbiting the collision orb
  const sparks = useMemo(
    () =>
      Array.from({ length: 24 }).map((_, i) => ({
        id: i,
        angle: (i / 24) * Math.PI * 2,
        delay: Math.random() * 0.3,
      })),
    []
  );

  // Smoke shards for Voldemort's defeat
  const smokeShards = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 200,
        y: (Math.random() - 0.5) * 200,
        size: 6 + Math.random() * 16,
        delay: Math.random() * 0.2,
      })),
    []
  );

  useEffect(() => {
    const tl = gsap.timeline({ onComplete });

    // Initial states
    gsap.set(flashRef.current, { opacity: 0 });
    gsap.set(harryRef.current, { x: "-60vw", opacity: 0 });
    gsap.set(voldRef.current, { x: "60vw", opacity: 0 });
    gsap.set([harryBeamRef.current, voldBeamRef.current], { scaleX: 0, opacity: 0, transformOrigin: "left center" });
    gsap.set(orbRef.current, { scale: 0, opacity: 0 });
    gsap.set(orbCoreRef.current, { scale: 0 });
    gsap.set(shockwaveRef.current, { scale: 0, opacity: 0 });
    gsap.set(smokeRef.current, { opacity: 0 });
    gsap.set(titleRef.current, { opacity: 0, y: 20 });
    gsap.set(whiteoutRef.current, { opacity: 0 });
    gsap.set(lightningRef.current, { opacity: 0 });

    // 0.0 — Thunder flash
    tl.to(lightningRef.current, { opacity: 1, duration: 0.08 })
      .to(lightningRef.current, { opacity: 0, duration: 0.12 })
      .to(lightningRef.current, { opacity: 0.8, duration: 0.06 })
      .to(lightningRef.current, { opacity: 0, duration: 0.18 });

    // 0.4 — Wizards rush in
    tl.to(harryRef.current, { x: "-22vw", opacity: 1, duration: 0.7, ease: "power3.out" }, 0.4)
      .to(voldRef.current, { x: "22vw", opacity: 1, duration: 0.7, ease: "power3.out" }, 0.4);

    // 0.9 — Title flash
    tl.to(titleRef.current, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.9);

    // 1.0 — Spells fire
    tl.call(() => setSpell("harry"), [], 1.0)
      .to(harryBeamRef.current, { scaleX: 1, opacity: 1, duration: 0.35, ease: "power4.out" }, 1.0)
      .call(() => setSpell("vold"), [], 1.05)
      .to(voldBeamRef.current, { scaleX: 1, opacity: 1, duration: 0.35, ease: "power4.out" }, 1.05);

    // 1.5 — Collision: Priori Incantatem
    tl.to(orbRef.current, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2)" }, 1.5)
      .to(orbCoreRef.current, { scale: 1, duration: 0.4, ease: "power2.out" }, 1.5)
      .to([harryRef.current, voldRef.current], { x: (i) => (i === 0 ? "-19vw" : "19vw"), duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 1 }, 1.5);

    // 2.4 — Harry overpowers — beam pushes toward Voldemort
    tl.to(harryBeamRef.current, { scaleX: 1.4, duration: 0.5, ease: "power2.in" }, 2.3)
      .to(voldBeamRef.current, { scaleX: 0.6, opacity: 0.4, duration: 0.5, ease: "power2.in" }, 2.3)
      .to(orbRef.current, { x: "12vw", scale: 1.6, duration: 0.5, ease: "power2.in" }, 2.3);

    // 2.8 — Voldemort shatters
    tl.to(voldRef.current, { opacity: 0, scale: 0.7, duration: 0.4, ease: "power3.in" }, 2.8)
      .to(smokeRef.current, { opacity: 1, duration: 0.2 }, 2.8)
      .call(() => {
        // Trigger smoke animation by toggling class
        smokeRef.current?.classList.add("smoke-active");
      }, [], 2.8);

    // 3.2 — Victory shockwave
    tl.to(shockwaveRef.current, { scale: 30, opacity: 1, duration: 0.9, ease: "power3.out" }, 3.2)
      .to(shockwaveRef.current, { opacity: 0, duration: 0.5, ease: "power2.in" }, 3.7)
      .to([harryRef.current, harryBeamRef.current, voldBeamRef.current, orbRef.current, smokeRef.current, titleRef.current], {
        opacity: 0,
        duration: 0.5,
      }, 3.5);

    // 4.0 — White-out, then fade
    tl.to(whiteoutRef.current, { opacity: 1, duration: 0.4, ease: "power2.in" }, 3.9)
      .to(whiteoutRef.current, { opacity: 0, duration: 0.5, ease: "power2.out" }, 4.3)
      .to(rootRef.current, { opacity: 0, duration: 0.4, ease: "power2.in" }, 4.5);

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[2000] pointer-events-none overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at center, hsl(var(--purple-deep) / 0.6) 0%, #000 70%)",
      }}
    >
      {/* Lightning flash */}
      <svg
        ref={lightningRef}
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="bolt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--gold-light))" stopOpacity="1" />
            <stop offset="100%" stopColor="hsl(var(--gold))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="hsl(var(--gold-light) / 0.15)" />
        <path
          d="M50 0 L48 30 L55 32 L45 60 L52 62 L40 100"
          stroke="url(#bolt)"
          strokeWidth="0.4"
          fill="none"
        />
      </svg>

      {/* HARRY — left silhouette */}
      <div
        ref={harryRef}
        className="absolute top-1/2 left-1/2 -translate-y-1/2"
        style={{ width: 180, height: 320, marginLeft: -90 }}
      >
        <svg viewBox="0 0 180 320" className="w-full h-full" style={{ filter: "drop-shadow(0 0 20px hsl(var(--gold) / 0.6))" }}>
          {/* Robe */}
          <path
            d="M90 80 L60 120 L40 280 L70 310 L110 310 L140 280 L120 120 Z"
            fill="hsl(var(--ink))"
            stroke="hsl(var(--gold-dark))"
            strokeWidth="1.5"
          />
          {/* Gryffindor scarf accent */}
          <rect x="75" y="105" width="30" height="40" fill="hsl(var(--crimson))" opacity="0.85" />
          <rect x="75" y="115" width="30" height="4" fill="hsl(var(--gold))" />
          <rect x="75" y="130" width="30" height="4" fill="hsl(var(--gold))" />
          {/* Head */}
          <circle cx="90" cy="60" r="28" fill="hsl(var(--ink))" stroke="hsl(var(--gold-dark))" strokeWidth="1.5" />
          {/* Glasses */}
          <circle cx="80" cy="58" r="6" fill="none" stroke="hsl(var(--gold))" strokeWidth="1.5" />
          <circle cx="100" cy="58" r="6" fill="none" stroke="hsl(var(--gold))" strokeWidth="1.5" />
          <line x1="86" y1="58" x2="94" y2="58" stroke="hsl(var(--gold))" strokeWidth="1.5" />
          {/* Lightning scar */}
          <path d="M75 42 L72 48 L77 50 L73 56" stroke="hsl(var(--crimson-light))" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Wand arm raised */}
          <line x1="135" y1="140" x2="175" y2="100" stroke="hsl(var(--ink))" strokeWidth="14" strokeLinecap="round" />
          {/* Wand */}
          <line x1="172" y1="103" x2="195" y2="80" stroke="hsl(var(--gold-dark))" strokeWidth="3" strokeLinecap="round" />
          {/* Wand tip glow */}
          {spell === "harry" && (
            <circle cx="195" cy="80" r="8" fill="hsl(var(--gold-light))">
              <animate attributeName="r" values="6;12;6" dur="0.4s" repeatCount="indefinite" />
            </circle>
          )}
        </svg>
      </div>

      {/* VOLDEMORT — right silhouette */}
      <div
        ref={voldRef}
        className="absolute top-1/2 left-1/2 -translate-y-1/2"
        style={{ width: 180, height: 320, marginLeft: -90, transform: "scaleX(-1)" }}
      >
        <svg viewBox="0 0 180 320" className="w-full h-full" style={{ filter: "drop-shadow(0 0 20px hsl(145 70% 40% / 0.7))" }}>
          {/* Dark robe */}
          <path
            d="M90 70 L50 130 L30 290 L70 312 L110 312 L150 290 L130 130 Z"
            fill="#050010"
            stroke="hsl(145 60% 25%)"
            strokeWidth="1.5"
          />
          {/* Hood shadow */}
          <path d="M90 35 L55 75 L60 110 L120 110 L125 75 Z" fill="#020008" stroke="hsl(145 50% 20%)" strokeWidth="1" />
          {/* Pale head */}
          <ellipse cx="90" cy="65" rx="22" ry="26" fill="hsl(40 20% 80%)" opacity="0.85" />
          {/* Snake-slit eyes */}
          <ellipse cx="82" cy="62" rx="3" ry="1.5" fill="hsl(0 100% 45%)" />
          <ellipse cx="98" cy="62" rx="3" ry="1.5" fill="hsl(0 100% 45%)" />
          {/* Slit nose */}
          <line x1="88" y1="72" x2="86" y2="78" stroke="hsl(0 60% 30%)" strokeWidth="1.5" />
          <line x1="92" y1="72" x2="94" y2="78" stroke="hsl(0 60% 30%)" strokeWidth="1.5" />
          {/* Wand arm */}
          <line x1="135" y1="140" x2="175" y2="100" stroke="#050010" strokeWidth="14" strokeLinecap="round" />
          <line x1="172" y1="103" x2="195" y2="80" stroke="#1a0a0a" strokeWidth="3" strokeLinecap="round" />
          {/* Wand tip glow — green */}
          {spell === "vold" && (
            <circle cx="195" cy="80" r="8" fill="hsl(120 100% 50%)">
              <animate attributeName="r" values="6;12;6" dur="0.4s" repeatCount="indefinite" />
            </circle>
          )}
        </svg>
      </div>

      {/* HARRY's beam — gold */}
      <div
        ref={harryBeamRef}
        className="absolute top-1/2 left-[28%] h-[6px] w-[22vw] -translate-y-1/2"
        style={{
          background:
            "linear-gradient(90deg, hsl(var(--gold-light)), hsl(var(--gold)) 50%, hsl(var(--gold-light)))",
          boxShadow:
            "0 0 20px hsl(var(--gold-light)), 0 0 40px hsl(var(--gold)), 0 0 80px hsl(var(--gold))",
          borderRadius: 999,
        }}
      />

      {/* VOLDEMORT's beam — green */}
      <div
        ref={voldBeamRef}
        className="absolute top-1/2 right-[28%] h-[6px] w-[22vw] -translate-y-1/2"
        style={{
          background:
            "linear-gradient(270deg, hsl(120 100% 60%), hsl(120 100% 40%) 50%, hsl(120 100% 60%))",
          boxShadow:
            "0 0 20px hsl(120 100% 60%), 0 0 40px hsl(120 100% 40%), 0 0 80px hsl(120 100% 30%)",
          borderRadius: 999,
          transformOrigin: "right center",
        }}
      />

      {/* Priori Incantatem orb */}
      <div
        ref={orbRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ width: 160, height: 160 }}
      >
        <div
          ref={orbCoreRef}
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle, hsl(var(--gold-light)) 0%, hsl(var(--gold)) 30%, hsl(var(--gold-dark) / 0.6) 60%, transparent 80%)",
            boxShadow:
              "0 0 60px hsl(var(--gold-light)), 0 0 120px hsl(var(--gold)), 0 0 200px hsl(var(--gold) / 0.6)",
          }}
        />
        {/* Orbit sparks */}
        {sparks.map((s) => (
          <span
            key={s.id}
            className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
            style={{
              background: "hsl(var(--gold-light))",
              boxShadow: "0 0 12px hsl(var(--gold-light))",
              animation: `spell-orbit 1.2s linear infinite`,
              animationDelay: `${s.delay}s`,
              transform: `rotate(${(s.angle * 180) / Math.PI}deg) translateX(70px)`,
            }}
          />
        ))}
      </div>

      {/* Smoke shards (Voldemort defeat) */}
      <div
        ref={smokeRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ marginLeft: "22vw" }}
      >
        {smokeShards.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full duel-smoke"
            style={{
              width: s.size,
              height: s.size,
              left: 0,
              top: 0,
              background: "radial-gradient(circle, #1a0a1a, transparent)",
              opacity: 0.6,
              animationDelay: `${s.delay}s`,
              ["--sx" as string]: `${s.x}px`,
              ["--sy" as string]: `${s.y}px`,
            }}
          />
        ))}
      </div>

      {/* Victory shockwave */}
      <div
        ref={shockwaveRef}
        className="absolute top-1/2 left-1/2 w-32 h-32 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--gold-light) / 0.9) 0%, hsl(var(--gold) / 0.6) 40%, transparent 70%)",
        }}
      />

      {/* Title flash */}
      <div
        ref={titleRef}
        className="absolute top-[14%] left-1/2 -translate-x-1/2 text-center px-4"
      >
        <p className="font-cinzel text-gold-dark uppercase tracking-[0.4em] text-[0.65rem] sm:text-xs mb-2">
          ✦ The Final Duel ✦
        </p>
        <h2
          className="font-decorative font-black text-gradient-gold leading-none"
          style={{
            fontSize: "clamp(1.6rem, 5vw, 3.5rem)",
            textShadow: "0 0 30px hsl(var(--gold) / 0.8)",
          }}
        >
          Expelliarmus!
        </h2>
        <p
          className="font-fell italic mt-2"
          style={{
            color: "hsl(120 80% 60%)",
            fontSize: "clamp(0.8rem, 2vw, 1.1rem)",
            textShadow: "0 0 12px hsl(120 100% 40%)",
          }}
        >
          "Avada Kedavra!"
        </p>
      </div>

      {/* White-out */}
      <div
        ref={whiteoutRef}
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, hsl(var(--gold-light)) 0%, hsl(var(--gold)) 40%, hsl(var(--gold-dark)) 80%)",
        }}
      />

      <style>{`
        .duel-smoke {
          animation: duel-smoke-rise 1.2s ease-out forwards;
        }
        @keyframes duel-smoke-rise {
          0%   { transform: translate(0, 0) scale(0.4); opacity: 0; }
          20%  { opacity: 0.8; }
          100% { transform: translate(var(--sx, 0), var(--sy, 0)) scale(2.5); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default DuelTransition;
