import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import Crest3D from "./Crest3D";

interface EntryPageProps {
  onEnter: () => void;
}

const getCrestSize = () => {
  if (typeof window === "undefined") return 160;
  if (window.innerWidth >= 768) return 200;
  if (window.innerWidth >= 640) return 160;
  return 120;
};

const EntryPage = ({ onEnter }: EntryPageProps) => {
  const [leaving, setLeaving] = useState(false);
  const [crestSize] = useState(getCrestSize);
  const [crestAnimate, setCrestAnimate] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<HTMLDivElement>(null);
  const crestRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const spellRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  const particles = useMemo(
    () =>
      Array.from({ length: 40 }).map(() => {
        const size = Math.random() * 4 + 2;
        return {
          size,
          left: `${Math.random() * 100}%`,
          duration: `${8 + Math.random() * 12}s`,
          delay: `${Math.random() * 10}s`,
        };
      }),
    []
  );

  // GSAP cinematic intro timeline
  useEffect(() => {
    gsap.set([titleRef.current, subRef.current, spellRef.current, btnRef.current, hintRef.current], { opacity: 0 });
    const tl = gsap.timeline({ delay: 0.3 });

    tl.to(sparkRef.current, { scale: 1, opacity: 1, duration: 0.5, ease: "power2.out" })
      .to(sparkRef.current, { scale: 12, opacity: 0, duration: 0.9, ease: "power3.out" }, "+=0.1")
      .call(() => setCrestAnimate(true), [], "-=0.4")
      .fromTo(titleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "+=0.8")
      .fromTo(subRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.5")
      .fromTo(spellRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9 }, "-=0.3")
      .fromTo(btnRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.2")
      .fromTo(hintRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.2");

    return () => {
      tl.kill();
    };
  }, []);

  const handleEnter = () => {
    if (leaving) return;
    setLeaving(true);
    const tl = gsap.timeline({ onComplete: onEnter });
    tl.to(crestRef.current, { opacity: 0, duration: 0.5, ease: "power3.in" })
      .to([titleRef.current, subRef.current, spellRef.current, btnRef.current, hintRef.current], { opacity: 0, y: -20, duration: 0.5, stagger: 0.05 }, "-=0.6")
      .to(rootRef.current, { opacity: 0, duration: 0.6, ease: "power2.in" }, "-=0.2");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") handleEnter();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[1000] flex flex-col items-center justify-center px-4 py-4 overflow-y-auto"
      style={{ background: "radial-gradient(ellipse at 50% 30%, hsl(var(--purple-deep)) 0%, hsl(var(--background)) 60%, #000 100%)" }}
    >
      {/* Spark ignition */}
      <div
        ref={sparkRef}
        className="absolute top-1/2 left-1/2 w-6 h-6 rounded-full pointer-events-none"
        style={{
          transform: "translate(-50%, -50%) scale(0)",
          background: "radial-gradient(circle, hsl(var(--gold-light)), hsl(var(--gold)) 40%, transparent 70%)",
          boxShadow: "0 0 60px hsl(var(--gold-light)), 0 0 120px hsl(var(--gold))",
        }}
      />

      {/* Rising particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full opacity-0"
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              bottom: -10,
              background: "hsl(var(--gold))",
              boxShadow: `0 0 ${p.size * 3}px hsl(var(--gold))`,
              animation: `float-particle linear infinite`,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Centered stack */}
      <div className="relative z-[2] flex flex-col items-center justify-center w-full max-w-2xl mx-auto">
        {/* 3D Crest — perfectly centered */}
        <div
          ref={crestRef}
          className="mx-auto mb-0"
          style={{ width: crestSize, height: crestSize, filter: "drop-shadow(0 0 30px hsl(var(--gold) / 0.6))" }}
        >
          <Crest3D size={crestSize} animate={crestAnimate} />
        </div>

      {/* Divider */}
      <div className="w-full text-center my-1 relative h-[2px] max-w-md">
        <div className="absolute inset-0 top-1/2" style={{ height: 1, background: "linear-gradient(90deg, transparent, hsl(var(--gold-dark)), hsl(var(--gold)), hsl(var(--gold-dark)), transparent)" }} />
        <span className="relative text-gold text-xl px-4">✦ ✦ ✦</span>
      </div>

      <h1
        ref={titleRef}
        className="font-decorative font-black text-center text-gradient-gold animate-shimmer-text leading-tight tracking-wider"
        style={{ fontSize: "clamp(1.8rem, 6vw, 4.5rem)" }}
      >
        Wizarding<br className="sm:hidden" /> Developer
      </h1>

      <p
        ref={subRef}
        className="font-cinzel text-parchment-dark/80 uppercase mt-3 text-center"
        style={{ letterSpacing: "0.3em", fontSize: "clamp(0.7rem, 2vw, 1.3rem)" }}
      >
        Portfolio of Magical Arts
      </p>

        <p
          ref={spellRef}
          className="font-fell italic text-gold-light text-center my-3 sm:my-6 px-4"
          style={{
            fontSize: "clamp(0.95rem, 2.5vw, 1.6rem)",
            textShadow: "0 0 20px hsl(var(--gold-light) / 0.6)",
          }}
        >
          "Lumos Maxima — Light pierces every darkness."
        </p>

        <button
          ref={btnRef}
          onClick={handleEnter}
          className="font-cinzel text-ink uppercase tracking-[0.2em] sm:tracking-[0.25em] text-xs sm:text-base px-8 sm:px-12 py-3 sm:py-4 clip-hex bg-gradient-gold transition-all duration-200 hover:scale-105 hover:brightness-110 cursor-none"
        >
          ⚡ Enter the Wizarding World ⚡
        </button>

        <p
          ref={hintRef}
          className="font-cinzel text-gold-dark/70 text-[0.55rem] sm:text-[0.65rem] tracking-[0.4em] uppercase mt-3 sm:mt-5 text-center"
        >
          "After all this time?" — Always. · Press Enter
        </p>
      </div>
    </div>
  );
};

export default EntryPage;
