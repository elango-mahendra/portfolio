import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Ornament from "./Ornament";
import FloatingTokens from "./FloatingTokens";
import SortingHat from "./SortingHat";

const ROLES = [
  "Full Stack Sorcerer",
  "Code Alchemist",
  "React Summoner",
  "API Enchanter",
  "Database Conjurer",
];

const Hero = () => {
  const [text, setText] = useState("");
  const [hatOpen, setHatOpen] = useState(false);
  const castleRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const typewriterRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // GSAP entrance
  useEffect(() => {
    const els = [taglineRef.current, nameRef.current, typewriterRef.current, badgeRef.current, quoteRef.current, btnsRef.current, scrollRef.current];
    gsap.set(els, { opacity: 0, y: 50 });
    gsap.to(els, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.18,
      delay: 0.2,
    });
  }, []);

  // Typewriter
  useEffect(() => {
    let roleIdx = 0, charIdx = 0, deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = ROLES[roleIdx];
      if (!deleting) {
        setText(current.slice(0, charIdx + 1));
        charIdx++;
        if (charIdx === current.length) {
          deleting = true;
          timeout = setTimeout(tick, 1800);
          return;
        }
      } else {
        setText(current.slice(0, charIdx - 1));
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % ROLES.length;
        }
      }
      timeout = setTimeout(tick, deleting ? 50 : 95);
    };
    timeout = setTimeout(tick, 800);
    return () => clearTimeout(timeout);
  }, []);

  // Parallax castle
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      if (castleRef.current) {
        castleRef.current.style.transform = `translateX(calc(-50% + ${x * 0.5}px)) translateY(${y * 0.3}px)`;
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 50% 20%, hsl(var(--purple-deep)) 0%, hsl(var(--background)) 55%, #000 100%)" }}
    >
      <FloatingTokens count={8} />

      {/* Castle silhouette */}
      <div ref={castleRef} className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(900px,100%)] opacity-[0.14] pointer-events-none">
        <svg viewBox="0 0 900 300" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <defs>
            <linearGradient id="castleG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(var(--gold))" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <rect x="200" y="100" width="500" height="200" fill="url(#castleG)" />
          <rect x="150" y="40" width="80" height="260" fill="url(#castleG)" />
          <rect x="670" y="40" width="80" height="260" fill="url(#castleG)" />
          <rect x="320" y="60" width="60" height="240" fill="url(#castleG)" />
          <rect x="520" y="60" width="60" height="240" fill="url(#castleG)" />
          <rect x="420" y="10" width="60" height="290" fill="url(#castleG)" />
          {[150, 175, 200, 670, 695, 720].map((x) => (
            <rect key={x} x={x} y="30" width="15" height="20" fill="url(#castleG)" />
          ))}
          {[420, 445, 470].map((x) => (
            <rect key={x} x={x} y="0" width="15" height="18" fill="url(#castleG)" />
          ))}
          {[
            [230, 0.5], [280, 0.4], [600, 0.5], [650, 0.3], [430, 0.7],
          ].map(([x, op], i) => (
            <rect key={i} x={x} y="130" width="20" height="30" fill="hsl(var(--gold))" opacity={op} rx="2" />
          ))}
          <circle cx="820" cy="80" r="30" fill="hsl(var(--gold) / 0.15)" stroke="hsl(var(--gold) / 0.3)" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-[2] text-center px-6 pt-32 pb-16 max-w-5xl mx-auto">
        <p ref={taglineRef} className="font-cinzel text-[0.75rem] md:text-[0.85rem] tracking-[0.5em] uppercase text-gold-dark mb-6">
          ✦ Welcome to the Wizarding World of Code ✦
        </p>

        <h1
          ref={nameRef}
          className="font-decorative font-black text-gradient-gold leading-[1.05] mb-4 animate-shimmer-text"
          style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
        >
          Elango M
        </h1>

        <p ref={typewriterRef} className="font-fell italic text-parchment min-h-[2.5rem] mb-6" style={{ fontSize: "clamp(1.1rem, 3vw, 1.8rem)" }}>
          {text}
          <span className="text-gold animate-flicker ml-1">|</span>
        </p>

        <div
          ref={badgeRef}
          className="inline-flex items-center gap-3 px-5 py-2 mb-10 clip-hex-sm font-cinzel text-[0.75rem] tracking-[0.2em] text-gold border"
          style={{ borderColor: "hsl(var(--gold) / 0.4)", background: "hsl(var(--gold-dark) / 0.1)" }}
        >
          <span>🦁</span>
          <span>House Gryffindor · Order of the Phoenix Developers</span>
          <span>🦁</span>
        </div>

        <Ornament />

        <p
          ref={quoteRef}
          className="font-fell italic text-parchment-dark max-w-xl mx-auto leading-loose my-8"
          style={{ fontSize: "1.1rem" }}
        >
          "It does not do to dwell on dreams and forget to live." — Brewing digital potions in React, Node.js & beyond from the ancient halls of Coimbatore.
        </p>

        <div ref={btnsRef} className="flex gap-3 sm:gap-4 md:gap-6 justify-center flex-wrap">
          <a href="#projects" className="font-cinzel text-[0.7rem] sm:text-[0.85rem] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-ink px-6 sm:px-10 py-2.5 sm:py-3 bg-gradient-gold clip-hex hover:scale-105 hover:brightness-110 transition-all cursor-none">
            ✦ View Artifacts
          </a>
          <a
            href="/Elango-M-Resume.pdf"
            download="Elango-M-Resume.pdf"
            className="font-cinzel text-[0.7rem] sm:text-[0.85rem] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-gold-light px-6 sm:px-10 py-2.5 sm:py-3 clip-hex border transition-all hover:bg-gold/10 hover:shadow-[0_0_30px_hsl(var(--gold)/0.4)] cursor-none"
            style={{ borderColor: "hsl(var(--gold))" }}
          >
            📜 Summon Resume
          </a>
          <button
            onClick={() => setHatOpen(true)}
            className="font-cinzel text-[0.7rem] sm:text-[0.85rem] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-gold px-6 sm:px-10 py-2.5 sm:py-3 clip-hex border transition-all hover:bg-gold/10 cursor-none"
            style={{ borderColor: "hsl(var(--gold-dark))" }}
          >
            🎩 Get Sorted
          </button>
        </div>
      </div>

      <SortingHat open={hatOpen} onOpenChange={setHatOpen} />

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in-up" style={{ animationDelay: "1.4s", animationFillMode: "both" }}>
        <span className="font-cinzel text-[0.65rem] tracking-[0.3em] uppercase text-gold-dark">Scroll Down</span>
        <div className="w-[2px] h-10 animate-wand-drop origin-top" style={{ background: "linear-gradient(180deg, hsl(var(--gold)), transparent)" }} />
      </div>
    </section>
  );
};

export default Hero;
