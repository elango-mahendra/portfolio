import { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

interface Project {
  artifact: string;
  realName: string;
  symbol: string;
  tier: string;
  desc: string;
  spells: string[];
  glow: string;
  github: string;
  live?: string;
  fx?: "scan" | "hologram" | "chat" | "hearts";
}

const PROJECTS: Project[] = [
  {
    artifact: "Mirror of Erised",
    realName: "Instagram Clone — AI Moderation",
    symbol: "🪞",
    tier: "✦ Charms Tier",
    desc: "Instagram-style social UI with built-in AI content moderation. Tesseract.js OCR scans uploaded images for harmful text before posts go live. Comment & caption filtering with explainable verdicts.",
    spells: ["React", "TypeScript", "Tesseract.js", "Lovable AI", "Gemini Vision"],
    glow: "radial-gradient(ellipse at 50% 50%, hsl(330 70% 40% / 0.6), hsl(263 69% 14% / 0.5) 70%)",
    github: "https://github.com/elango-mahendra/insta-ai-moderator",
    fx: "scan",
  },
  {
    artifact: "The Sorting Hat",
    realName: "Project Management for Corporate",
    symbol: "🏗️",
    tier: "✦ Transfiguration Tier",
    desc: "Full-stack corporate project hub with dashboards, JWT auth, and real-time task tracking. Boosted team productivity by 30% through clean state architecture.",
    spells: ["React 18", "Vite", "Tailwind", "Node", "Express", "MongoDB", "JWT"],
    glow: "radial-gradient(ellipse at 50% 50%, hsl(145 47% 30% / 0.7), hsl(45 49% 54% / 0.25) 70%)",
    github: "https://github.com/elango-mahendra/Project-Manager-IT",
    fx: "hologram",
  },
  {
    artifact: "Tom Riddle's Diary",
    realName: "ChatGPT Clone (Gemini)",
    symbol: "📓",
    tier: "✦ Divination Tier",
    desc: "A talking diary that answers your every question — powered by Google Gemini-1.5-pro. Conversation history sidebar, rich text formatting, automatic key rotation when one tires out.",
    spells: ["React", "Vite", "Google Generative AI", "Gemini 1.5"],
    glow: "radial-gradient(ellipse at 50% 50%, hsl(263 69% 24% / 0.7), hsl(0 100% 27% / 0.3) 70%)",
    github: "https://github.com/elango-mahendra/GeminiChat",
    fx: "chat",
  },
  {
    artifact: "Amortentia Phial",
    realName: "CupidHub — Love Diary",
    symbol: "💖",
    tier: "✦ Potions Tier",
    desc: "A romantic full-stack journal for couples — quotes, photo gallery, calendar of memories. Deployed serverless on Netlify with MongoDB Atlas, JWT-secured private moments.",
    spells: ["React", "Tailwind", "Express", "MongoDB", "Netlify Functions"],
    glow: "radial-gradient(ellipse at 50% 50%, hsl(345 75% 45% / 0.6), hsl(41 80% 72% / 0.25) 70%)",
    github: "https://github.com/elango-mahendra/CupidHub",
    fx: "hearts",
  },
  {
    artifact: "Marauder's Map",
    realName: "AI DevKit Pro",
    symbol: "🗺️",
    tier: "✦ Defense Vs. The Dark Arts",
    desc: "An all-knowing AI tool for text summarization & multi-utility magic — slashing reading time by 50%. BERT-powered NLP, secure sharing, Markdown preview.",
    spells: ["React", "Python", "Node.js", "BERT", "AWS", "OAuth2"],
    glow: "radial-gradient(ellipse at 50% 50%, hsl(45 80% 35% / 0.6), hsl(0 100% 27% / 0.3) 70%)",
    github: "https://github.com/elango-mahendra",
  },
  {
    artifact: "The Hospital Wing",
    realName: "Healthcare Web Application",
    symbol: "⚕️",
    tier: "✦ Healing Arts Tier",
    desc: "Engineered at OneData — a healthcare platform serving 200+ patients with REST API integrations that accelerated data retrieval by 40% and streamlined clinical workflows.",
    spells: ["React", "Node.js", "Express", "REST APIs", "Agile"],
    glow: "radial-gradient(ellipse at 50% 50%, hsl(145 60% 35% / 0.7), hsl(45 49% 54% / 0.2) 70%)",
    github: "https://github.com/elango-mahendra",
  },
];

const FxOverlay = ({ fx, hovered }: { fx?: Project["fx"]; hovered: boolean }) => {
  if (!fx) return null;

  if (fx === "scan") {
    return (
      <>
        {/* Animated scan line */}
        <div
          className="absolute left-0 right-0 h-[3px] pointer-events-none z-[3]"
          style={{
            background: "linear-gradient(90deg, transparent, hsl(var(--gold-light)), transparent)",
            boxShadow: "0 0 20px hsl(var(--gold-light)), 0 0 40px hsl(var(--gold))",
            top: 0,
            animation: `scan-line ${hovered ? "1.2s" : "2.6s"} linear infinite`,
          }}
        />
        {/* OCR detection chip */}
        <div
          className="absolute top-3 left-3 z-[3] font-cinzel text-[0.55rem] tracking-[0.2em] uppercase px-2 py-1 border"
          style={{
            color: "hsl(var(--gold-light))",
            borderColor: "hsl(var(--gold) / 0.5)",
            background: "hsl(var(--background) / 0.7)",
            animation: "scan-flash 1.6s ease-in-out infinite",
          }}
        >
          ⦿ OCR · Scanning
        </div>
      </>
    );
  }

  if (fx === "hologram") {
    return (
      <div className="absolute inset-0 pointer-events-none z-[1] overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, hsl(var(--gold-light) / 0.12) 0px, hsl(var(--gold-light) / 0.12) 1px, transparent 1px, transparent 4px)",
          }}
        />
        <div className="absolute top-3 left-3 font-cinzel text-[0.55rem] tracking-[0.2em] uppercase text-gold-light/70">
          ▮ DASHBOARD ONLINE
        </div>
      </div>
    );
  }

  if (fx === "chat") {
    return (
      <div className="absolute inset-0 pointer-events-none z-[2] overflow-hidden">
        <div
          className="absolute right-4 top-8 px-3 py-1.5 text-[0.6rem] font-cinzel tracking-wider rounded-full border"
          style={{
            color: "hsl(var(--gold-light))",
            borderColor: "hsl(var(--gold) / 0.4)",
            background: "hsl(var(--background) / 0.8)",
            animation: "candle-float 2.2s ease-in-out infinite",
          }}
        >
          💬 ...
        </div>
        <div
          className="absolute left-6 bottom-4 px-3 py-1.5 text-[0.6rem] font-cinzel tracking-wider rounded-full border"
          style={{
            color: "hsl(var(--parchment))",
            borderColor: "hsl(var(--gold) / 0.3)",
            background: "hsl(var(--background) / 0.7)",
            animation: "candle-float 2.6s ease-in-out infinite 0.4s",
          }}
        >
          ✦ Lumos
        </div>
      </div>
    );
  }

  if (fx === "hearts") {
    return (
      <div className="absolute inset-0 pointer-events-none z-[2] overflow-hidden">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className="absolute text-base"
            style={{
              left: `${15 + i * 16}%`,
              bottom: -10,
              color: "hsl(345 75% 60%)",
              filter: "drop-shadow(0 0 8px hsl(345 75% 60% / 0.8))",
              animation: `float-particle ${4 + i * 0.6}s linear infinite`,
              animationDelay: `${i * 0.7}s`,
            }}
          >
            ♥
          </span>
        ))}
      </div>
    );
  }

  return null;
};

const ArtifactCard = ({ p, index }: { p: Project; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = innerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 12;
    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const handleLeave = () => {
    setHovered(false);
    if (innerRef.current) {
      innerRef.current.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
    }
  };

  return (
    <div
      ref={ref}
      className="reveal group"
      style={{
        transitionDelay: `${index * 80}ms`,
        perspective: "1000px",
        ...(visible ? { opacity: 1, transform: "translateY(0)" } : {}),
      }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
    >
      <div
        ref={innerRef}
        className="relative overflow-hidden border h-full flex flex-col will-change-transform"
        style={{
          borderColor: hovered ? "hsl(var(--gold) / 0.6)" : "hsl(var(--gold) / 0.18)",
          background: "linear-gradient(135deg, hsl(36 100% 3% / 0.95), hsl(145 30% 6% / 0.95))",
          transformStyle: "preserve-3d",
          transition: "transform 0.25s ease-out, border-color 0.4s ease, box-shadow 0.4s ease",
          boxShadow: hovered ? "0 25px 60px -15px hsl(var(--gold) / 0.35), 0 0 0 1px hsl(var(--gold) / 0.1) inset" : "none",
        }}
      >
        {/* Banner */}
        <div className="h-[160px] sm:h-[180px] relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 opacity-60 group-hover:opacity-100 transition-opacity duration-500" style={{ background: p.glow }} />
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 50%, transparent, hsl(var(--background)) 80%)" }} />
          <FxOverlay fx={p.fx} hovered={hovered} />
          <span
            className="text-5xl sm:text-6xl relative z-[2]"
            style={{
              filter: "drop-shadow(0 0 20px hsl(var(--gold) / 0.8))",
              transform: "translateZ(40px)",
              animation: "float-crest 4s ease-in-out infinite",
            }}
          >
            {p.symbol}
          </span>
          <span className="absolute top-6 left-8 text-gold-light text-xs animate-flicker">✦</span>
          <span className="absolute bottom-8 right-10 text-gold text-sm animate-flicker" style={{ animationDelay: "0.4s" }}>✧</span>
          <span className="absolute top-12 right-16 text-gold-dark text-xs animate-flicker" style={{ animationDelay: "0.8s" }}>✦</span>
        </div>

        <div className="p-5 sm:p-7 flex-1 flex flex-col" style={{ transform: "translateZ(20px)" }}>
          <span className="font-cinzel text-[0.6rem] tracking-[0.3em] uppercase text-gold-dark mb-2 block">{p.tier}</span>
          <h3 className="font-decorative text-lg sm:text-xl text-gradient-gold mb-1">{p.artifact}</h3>
          <p className="font-fell italic text-parchment-dark text-xs sm:text-sm mb-3">— {p.realName}</p>
          <p className="text-parchment-dark/90 text-[0.85rem] sm:text-[0.92rem] leading-[1.7] mb-5 flex-1">{p.desc}</p>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {p.spells.map((s) => (
              <span
                key={s}
                className="font-cinzel text-[0.55rem] sm:text-[0.6rem] tracking-wider px-2 sm:px-2.5 py-1 border text-gold-dark"
                style={{ borderColor: "hsl(var(--gold) / 0.25)", background: "hsl(var(--gold-dark) / 0.06)" }}
              >
                {s}
              </span>
            ))}
          </div>

          <div className="flex gap-5 pt-3 border-t" style={{ borderColor: "hsl(var(--gold) / 0.15)" }}>
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="font-cinzel text-[0.65rem] sm:text-[0.7rem] tracking-[0.2em] uppercase text-gold hover:text-gold-light flex items-center gap-1.5 cursor-none">
                ⚡ Live Demo
              </a>
            )}
            <a href={p.github} target="_blank" rel="noreferrer" className="font-cinzel text-[0.65rem] sm:text-[0.7rem] tracking-[0.2em] uppercase text-gold hover:text-gold-light flex items-center gap-1.5 cursor-none">
              📜 Source
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 sm:py-28 relative" style={{ background: "linear-gradient(180deg, hsl(var(--background)), hsl(80 20% 4%), hsl(var(--background)))" }}>
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          chapter="Chapter III"
          title="The Artifacts Chamber"
          subtitle="Six magical artifacts forged through countless nights of incantation, debugging, and triumphant deploys."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {PROJECTS.map((p, i) => (
            <ArtifactCard key={p.realName} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
