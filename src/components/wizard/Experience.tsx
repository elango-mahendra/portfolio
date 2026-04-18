import { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

interface ChronicleItem {
  date: string;
  role: string;
  org: string;
  desc: string;
  achievements: string[];
}

const ITEMS: ChronicleItem[] = [
  {
    date: "✦ Sep 2025 — Present",
    role: "Full Stack Developer Intern",
    org: "OneData Software Solutions · Coimbatore",
    desc: "Engineered a healthcare web application that serves 200+ users for efficient patient data management within a real-world clinical workflow.",
    achievements: [
      "Integrated RESTful APIs that accelerated data retrieval by 40%",
      "Optimized operational workflows for daily clinical use",
      "Collaborated in Agile sprints alongside senior practitioners",
    ],
  },
  {
    date: "✦ Feb 2024 — Mar 2024",
    role: "Software Developer Intern",
    org: "Yectra Technologies · Coimbatore",
    desc: "Streamlined the dark arts of SSL/TLS certificate management, fortifying the kingdom's digital walls.",
    achievements: [
      "Cut manual SSL/TLS renewal effort by 30%",
      "Built automated monitoring scripts ensuring 100% on-time updates",
      "Reduced security incidents by 25% through proactive alerting",
    ],
  },
  {
    date: "✦ Sep 2022 — Apr 2026",
    role: "Apprentice — B.Tech Computer Science",
    org: "Dr. NGP Institute of Technology · Coimbatore",
    desc: "Studying the foundational spells of Computer Science — DSA, OOP, DBMS, Operating Systems, and Computer Networks. CGPA 7.5 and rising.",
    achievements: [
      "Won 1st Prize (2025) in inter-college coding competition as team co-lead",
      "Winner — Paper Presentation at KCT College",
      "Solved 150+ questions on LeetCode & HackerRank",
      "Completed Cloud Computing — NPTEL, IIT Kharagpur (82%)",
    ],
  },
  {
    date: "✦ Mar 2019 — May 2020",
    role: "Higher Secondary Education",
    org: "Vishwesvaraiyah Matric Higher Secondary · Thoppur",
    desc: "First steps into the wizarding world of computing — graduating with 86.6% and a quiet obsession for how the internet actually worked.",
    achievements: [],
  },
];

const TimelineItem = ({ item, index }: { item: ChronicleItem; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative mb-16 last:mb-0 transition-all duration-700 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(-30px)",
        transitionDelay: `${index * 120}ms`,
      }}
    >
      {/* Diamond node */}
      <div
        className="absolute -left-12 top-1.5 w-4 h-4 rotate-45 border-2 group-hover:shadow-[0_0_30px_hsl(var(--gold-light))] transition-shadow"
        style={{
          background: "hsl(var(--gold-dark))",
          borderColor: "hsl(var(--gold))",
          boxShadow: "0 0 15px hsl(var(--gold))",
          animation: "pulse-glow 2.5s ease-in-out infinite",
        }}
      />
      <div className="font-cinzel text-[0.75rem] tracking-[0.3em] uppercase text-gold-dark mb-2">{item.date}</div>
      <div className="font-cinzel text-xl text-gold mb-1">{item.role}</div>
      <div className="font-fell italic text-parchment-dark mb-3">{item.org}</div>
      <p className="text-parchment-dark text-[0.95rem] leading-[1.8] mb-3">{item.desc}</p>
      {item.achievements.length > 0 && (
        <ul className="list-none mt-3">
          {item.achievements.map((a) => (
            <li key={a} className="relative pl-6 mb-2 text-parchment-dark/90 text-sm leading-relaxed">
              <span className="absolute left-0 text-gold-dark text-xs">⚡</span>
              {a}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-28 relative" style={{ background: "linear-gradient(180deg, hsl(var(--background)), hsl(0 20% 5%), hsl(var(--background)))" }}>
      <div className="container max-w-4xl mx-auto px-6">
        <SectionHeader
          chapter="Chapter IV"
          title="The Magical Chronicle"
          subtitle="Inscribed in the eternal records of the Ministry of Code — every internship, every sleepless deploy."
        />

        <div className="relative pl-12">
          <div
            className="absolute left-px top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(180deg, transparent, hsl(var(--gold-dark)) 10%, hsl(var(--gold)) 50%, hsl(var(--gold-dark)) 90%, transparent)" }}
          />
          {ITEMS.map((item, i) => (
            <TimelineItem key={item.org} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
