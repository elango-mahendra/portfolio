import SectionHeader from "./SectionHeader";
import portrait from "@/assets/elango-gryffindor.png";

const TRAITS = ["Gryffindor", "Bold Creator", "Problem Solver", "Team Player", "Always Learning", "DSA Adept"];

const About = () => {
  return (
    <section id="about" className="py-28 relative" style={{ background: "linear-gradient(180deg, hsl(var(--background)) 0%, hsl(36 30% 4%) 50%, hsl(var(--background)) 100%)" }}>
      <div className="container max-w-6xl mx-auto px-6">
        <SectionHeader chapter="Chapter I" title="The Wizard Behind the Code" subtitle="Trained at the finest digital academies, wielding the ancient arts of code and design." />

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Portrait */}
          <div className="reveal flex justify-center">
            <div className="relative w-[320px] h-[400px]">
              <svg viewBox="0 0 320 400" className="absolute inset-0 w-full h-full" fill="none">
                <defs>
                  <linearGradient id="portraitG" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="hsl(var(--gold-dark))" />
                    <stop offset="0.5" stopColor="hsl(var(--gold-light))" />
                    <stop offset="1" stopColor="hsl(var(--gold-dark))" />
                  </linearGradient>
                </defs>
                <rect x="2" y="2" width="316" height="396" rx="4" stroke="url(#portraitG)" strokeWidth="1.5" fill="none" />
                <rect x="8" y="8" width="304" height="384" rx="2" stroke="url(#portraitG)" strokeWidth="0.8" fill="none" strokeDasharray="6,4" />
                <g fill="hsl(var(--gold))">
                  <polygon points="2,2 30,2 2,30" opacity="0.8" />
                  <polygon points="318,2 290,2 318,30" opacity="0.8" />
                  <polygon points="2,398 30,398 2,370" opacity="0.8" />
                  <polygon points="318,398 290,398 318,370" opacity="0.8" />
                  <text x="14" y="20" fontSize="14">✦</text>
                  <text x="292" y="20" fontSize="14">✦</text>
                  <text x="14" y="392" fontSize="14">✦</text>
                  <text x="292" y="392" fontSize="14">✦</text>
                </g>
                <circle cx="160" cy="2" r="4" fill="hsl(var(--gold))" />
                <circle cx="160" cy="398" r="4" fill="hsl(var(--gold))" />
                <circle cx="2" cy="200" r="4" fill="hsl(var(--gold))" />
                <circle cx="318" cy="200" r="4" fill="hsl(var(--gold))" />
              </svg>

              <div
                className="absolute inset-5 overflow-hidden"
                style={{ background: "linear-gradient(135deg, #1A1000, #2A1800, #1A0A00)" }}
              >
                <img
                  src={portrait}
                  alt="Elango M — Gryffindor wizard portrait"
                  loading="lazy"
                  className="w-full h-full object-cover animate-float-crest"
                  style={{ filter: "drop-shadow(0 0 30px hsl(var(--gold) / 0.5))", animationDuration: "6s" }}
                />
                {/* Orbiting sparks */}
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full bg-gold animate-spell-orbit pointer-events-none"
                    style={{ animationDelay: `${i * 2}s`, boxShadow: "0 0 8px hsl(var(--gold))" }}
                  />
                ))}
                {/* Parchment vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "radial-gradient(ellipse at center, transparent 55%, hsl(var(--ink) / 0.7) 100%)" }}
                />
              </div>

              {/* Floating candles */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-8 pointer-events-none">
                {[
                  { h: 50, dur: "3.2s", d: "0s" },
                  { h: 35, dur: "2.8s", d: "0.5s" },
                  { h: 60, dur: "3.5s", d: "1s" },
                ].map((c, i) => (
                  <div key={i} className="flex flex-col items-center animate-candle-float" style={{ animationDuration: c.dur, animationDelay: c.d }}>
                    <div
                      className="w-1.5 h-3 rounded-t-full animate-flicker"
                      style={{
                        background: "radial-gradient(ellipse at 50% 100%, #FFF176 0%, #FFD54F 40%, #FF6F00 80%, transparent 100%)",
                        filter: "blur(0.5px)",
                      }}
                    />
                    <div className="w-1.5 rounded-sm" style={{ height: c.h, background: "linear-gradient(180deg, hsl(var(--parchment)), hsl(var(--parchment-dark)))" }} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="reveal" style={{ transitionDelay: "0.2s" }}>
            <h3 className="font-cinzel text-base tracking-[0.3em] uppercase text-gold-dark mb-6">✦ The Chosen Developer</h3>
            <p className="text-parchment-dark text-[1.05rem] leading-[1.9] mb-6">
              Born in the ancient halls of <span className="text-gold">Coimbatore</span>, I am a Full Stack Developer who transforms complex ideas into elegant, living digital artifacts. Like a well-cast Transfiguration spell, I reshape raw data into beautiful realities with React, Node.js, and the dark arts of databases.
            </p>
            <p className="text-parchment-dark text-[1.05rem] leading-[1.9] mb-6">
              Currently studying at <span className="text-gold">Dr. NGP Institute of Technology</span> (B.Tech CSE, CGPA 7.5), and tested in battle through internships at OneData and Yectra Technologies — where I built healthcare apps for 200+ users and automated SSL workflows that cut manual effort by 30%.
            </p>
            <p className="text-parchment-dark text-[1.05rem] leading-[1.9] mb-6">
              When not summoning code from the void, I solve puzzles on LeetCode (150+ defeated), brew side-projects for fun, and occasionally wonder if the Sorting Hat would have placed me in Ravenclaw.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              {TRAITS.map((t) => (
                <span
                  key={t}
                  className="font-cinzel text-[0.7rem] tracking-[0.2em] uppercase px-4 py-1.5 text-gold border clip-hex-xs"
                  style={{ borderColor: "hsl(var(--gold) / 0.3)", background: "hsl(var(--gold-dark) / 0.08)" }}
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { v: "150+", l: "Spells Solved\n(LeetCode)" },
                { v: "200+", l: "Users Served\n(Internship)" },
                { v: "82%", l: "Cloud Mastery\n(NPTEL IIT-KGP)" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-decorative text-3xl text-gradient-gold">{s.v}</div>
                  <div className="font-cinzel text-[0.65rem] tracking-[0.2em] uppercase text-gold-dark mt-1 whitespace-pre-line">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
