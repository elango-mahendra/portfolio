import SectionHeader from "./SectionHeader";
import Ornament from "./Ornament";

const LINKS = [
  { icon: "📧", label: "Send Owl Post", href: "mailto:elangoandhiscareer@gmail.com" },
  { icon: "⚡", label: "GitHub Grimoire", href: "https://github.com/elango-mahendra" },
  { icon: "🏰", label: "Ministry Profile", href: "https://www.linkedin.com/in/elango-mahendran" },
  { icon: "📞", label: "Floo Network", href: "tel:+917010452880" },
  { icon: "📜", label: "Summon Resume", href: "/Elango-M-Resume.pdf", download: "Elango-M-Resume.pdf" as const },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="pt-28 pb-20 relative"
      style={{ background: "radial-gradient(ellipse at 50% 100%, hsl(var(--purple-deep)) 0%, hsl(var(--background)) 60%, #000 100%)" }}
    >
      <div className="container max-w-4xl mx-auto px-6">
        <SectionHeader
          chapter="Chapter V"
          title="The Owlery"
          subtitle="Send your finest owl with a message. All correspondence — collaborations, opportunities, philosophical debates over butterbeer — most welcome."
        />

        <div className="max-w-2xl mx-auto reveal">
          <div
            className="relative p-10 md:p-14 border clip-notch-lg overflow-hidden"
            style={{
              background: "linear-gradient(135deg, hsl(var(--ink) / 0.85), hsl(263 60% 8% / 0.85))",
              borderColor: "hsl(var(--gold) / 0.3)",
            }}
          >
            <div className="absolute top-0 inset-x-0 h-px" style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold)), transparent)" }} />
            <div className="text-5xl text-center mb-6 animate-float-crest" style={{ filter: "drop-shadow(0 0 20px hsl(var(--gold)))" }}>🦉</div>

            <p className="font-fell italic text-parchment-dark text-[1.1rem] leading-[1.8] mb-10 text-center">
              Whether you seek a skilled developer for your next quest, wish to collaborate on a magical artifact, or simply desire to exchange knowledge — my owl is always perched, ready to fly.
            </p>

            <div className="flex flex-wrap gap-3 justify-center mb-10">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  download={(l as any).download}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-2 font-cinzel text-[0.78rem] tracking-[0.15em] uppercase text-gold px-6 py-3 border clip-hex-sm transition-all hover:border-gold hover:bg-gold/15 hover:shadow-[0_0_25px_hsl(var(--gold)/0.3)] cursor-none"
                  style={{ borderColor: "hsl(var(--gold) / 0.3)", background: "hsl(var(--gold-dark) / 0.08)" }}
                >
                  <span>{l.icon}</span>
                  <span>{l.label}</span>
                </a>
              ))}
            </div>

            <Ornament />

            <div className="font-fell text-gold-light text-xl text-center mt-6 break-all">
              elangoandhiscareer@gmail.com
            </div>
            <div className="font-fell text-gold-dark text-base text-center mt-2">
              Coimbatore, India · +91 70104 52880
            </div>

            <p className="font-cinzel text-[0.7rem] tracking-[0.3em] uppercase text-gold-dark mt-8 text-center">
              Available for Internships · Full-time · Freelance Quests
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
