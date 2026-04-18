import SectionHeader from "./SectionHeader";

interface Spell {
  icon: string;
  name: string;
  spellClass: string;
  desc: string;
  mastery: number;
}

const SPELLS: Spell[] = [
  { icon: "🪄", name: "React & TypeScript", spellClass: "Charms · Year 7", desc: "Conjuring component spells, hooks, and reactive interfaces with type-safe precision.", mastery: 92 },
  { icon: "⚗️", name: "Node.js & Express", spellClass: "Potions · Year 6", desc: "Brewing scalable REST APIs and server-side enchantments that never go cold.", mastery: 88 },
  { icon: "🐍", name: "Python", spellClass: "Parseltongue · Year 5", desc: "Speaking the serpent's tongue for scripting, automation, and data sorcery.", mastery: 85 },
  { icon: "📜", name: "MongoDB & PostgreSQL", spellClass: "Ancient Runes · Year 6", desc: "Inscribing data into eternal scrolls — relational and document, both bend to my will.", mastery: 86 },
  { icon: "🧪", name: "Selenium & Playwright", spellClass: "Defense Vs. Bugs · Year 5", desc: "Casting test charms to defend code against the dark arts of regression.", mastery: 80 },
  { icon: "☕", name: "Java & OOP", spellClass: "Transfiguration · Year 5", desc: "Shape-shifting objects, interfaces, and inheritance trees with classical discipline.", mastery: 78 },
  { icon: "🌿", name: "Vue & Tailwind", spellClass: "Herbology · Year 4", desc: "Cultivating progressive frontends with utility-first styling that grows organically.", mastery: 75 },
  { icon: "🦉", name: "Git, Postman & DevTools", spellClass: "Owl Post · Year 7", desc: "Sending messages through history, debugging requests, and inspecting the spell trace.", mastery: 90 },
];

const SkillBar = ({ value, animate }: { value: number; animate: boolean }) => (
  <div className="h-[3px] bg-gold/15 rounded-sm overflow-hidden">
    <div
      className="h-full rounded-sm transition-[width] duration-[1500ms] ease-out"
      style={{
        width: animate ? `${value}%` : 0,
        background: "linear-gradient(90deg, hsl(var(--gold-dark)), hsl(var(--gold)), hsl(var(--gold-light)))",
        boxShadow: "0 0 8px hsl(var(--gold))",
      }}
    />
  </div>
);

import { useEffect, useRef, useState } from "react";

const SpellCard = ({ spell, index }: { spell: Spell; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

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
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 8 });
  };
  const onLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="reveal perspective-1000"
      style={{
        transitionDelay: `${index * 60}ms`,
        ...(visible ? { opacity: 1, transform: "translateY(0)" } : {}),
      }}
    >
      <div
        className="p-7 relative overflow-hidden border clip-notch transition-all duration-500 hover:border-gold/60"
        style={{
          background: "linear-gradient(135deg, hsl(var(--ink) / 0.9), hsl(263 60% 8% / 0.9))",
          borderColor: "hsl(var(--gold) / 0.2)",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 0.2s ease, border-color 0.4s, box-shadow 0.4s",
          boxShadow: tilt.rx || tilt.ry ? "0 25px 60px hsl(var(--gold) / 0.18), inset 0 1px 0 hsl(var(--gold) / 0.2)" : "none",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, hsl(var(--gold) / 0.06) 0%, transparent 70%)" }}
        />
        <span className="text-4xl block mb-3">{spell.icon}</span>
        <h3 className="font-cinzel font-bold text-gold tracking-wider mb-1">{spell.name}</h3>
        <p className="font-fell italic text-gold-dark text-sm mb-4">{spell.spellClass}</p>
        <p className="text-parchment-dark text-[0.92rem] leading-[1.7] mb-5">{spell.desc}</p>
        <div className="flex items-center justify-between mb-1">
          <span className="font-cinzel text-[0.6rem] tracking-[0.2em] uppercase text-gold-dark">Mastery</span>
          <span className="font-cinzel text-[0.7rem] text-gold">{spell.mastery}%</span>
        </div>
        <SkillBar value={spell.mastery} animate={visible} />
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-28 relative" style={{ background: "linear-gradient(180deg, hsl(var(--background)), hsl(263 50% 5%), hsl(var(--background)))" }}>
      <div className="container max-w-6xl mx-auto px-6">
        <SectionHeader chapter="Chapter II" title="The Spellbook" subtitle="An ever-growing grimoire of charms, hexes, and incantations mastered through patient study." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SPELLS.map((s, i) => (
            <SpellCard key={s.name} spell={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
