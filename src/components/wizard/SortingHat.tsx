import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

type House = "gryffindor" | "ravenclaw" | "hufflepuff" | "slytherin";

const QUESTIONS: { q: string; options: { label: string; house: House }[] }[] = [
  {
    q: "When you face a tough bug, you...",
    options: [
      { label: "Dive in headfirst, fearless", house: "gryffindor" },
      { label: "Research everything first", house: "ravenclaw" },
      { label: "Ask the team patiently", house: "hufflepuff" },
      { label: "Find the cleverest shortcut", house: "slytherin" },
    ],
  },
  {
    q: "Your dream project is...",
    options: [
      { label: "Bold, world-changing app", house: "gryffindor" },
      { label: "Elegant, technically perfect", house: "ravenclaw" },
      { label: "Helping real people daily", house: "hufflepuff" },
      { label: "High-stakes, high-reward", house: "slytherin" },
    ],
  },
  {
    q: "Pick a magical tool...",
    options: [
      { label: "Sword of Gryffindor ⚔️", house: "gryffindor" },
      { label: "Ancient spellbook 📖", house: "ravenclaw" },
      { label: "Helping potion 🧪", house: "hufflepuff" },
      { label: "Invisibility cloak 🌫️", house: "slytherin" },
    ],
  },
  {
    q: "Your code review style is...",
    options: [
      { label: "Direct and honest", house: "gryffindor" },
      { label: "Detailed and analytical", house: "ravenclaw" },
      { label: "Kind and encouraging", house: "hufflepuff" },
      { label: "Strategic — pick battles", house: "slytherin" },
    ],
  },
  {
    q: "After a successful deploy you...",
    options: [
      { label: "Celebrate loudly 🎉", house: "gryffindor" },
      { label: "Document everything", house: "ravenclaw" },
      { label: "Thank the whole team", house: "hufflepuff" },
      { label: "Plan the next conquest", house: "slytherin" },
    ],
  },
];

const HOUSE_DATA: Record<House, { name: string; emoji: string; color: string; trait: string; quote: string }> = {
  gryffindor: { name: "Gryffindor", emoji: "🦁", color: "0 100% 27%", trait: "Brave · Bold · Daring", quote: "You've a thirst to prove yourself!" },
  ravenclaw: { name: "Ravenclaw", emoji: "🦅", color: "210 80% 30%", trait: "Wise · Witty · Curious", quote: "Wit beyond measure is one's greatest treasure." },
  hufflepuff: { name: "Hufflepuff", emoji: "🦡", color: "45 90% 45%", trait: "Loyal · Patient · True", quote: "Those patient Hufflepuffs are true and unafraid of toil." },
  slytherin: { name: "Slytherin", emoji: "🐍", color: "145 60% 25%", trait: "Cunning · Ambitious · Resourceful", quote: "You'll achieve greatness, no doubt about it." },
};

interface SortingHatProps {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}

const SortingHat = ({ open, onOpenChange }: SortingHatProps) => {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<House, number>>({ gryffindor: 0, ravenclaw: 0, hufflepuff: 0, slytherin: 0 });
  const [sorting, setSorting] = useState(false);
  const [result, setResult] = useState<House | null>(null);

  const reset = () => {
    setStep(0);
    setScores({ gryffindor: 0, ravenclaw: 0, hufflepuff: 0, slytherin: 0 });
    setResult(null);
    setSorting(false);
  };

  const handleClose = (o: boolean) => {
    onOpenChange(o);
    if (!o) setTimeout(reset, 400);
  };

  const choose = (house: House) => {
    const next = { ...scores, [house]: scores[house] + 1 };
    setScores(next);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setSorting(true);
      setTimeout(() => {
        const winner = (Object.keys(next) as House[]).reduce((a, b) => (next[a] >= next[b] ? a : b));
        setResult(winner);
        setSorting(false);
      }, 2200);
    }
  };

  const current = QUESTIONS[step];
  const progress = ((step + 1) / QUESTIONS.length) * 100;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className="max-w-lg w-[calc(100vw-2rem)] sm:w-full p-0 border-0 bg-transparent shadow-none"
      >
        <DialogTitle className="sr-only">Sorting Hat Quiz</DialogTitle>
        <div
          className="relative clip-notch-lg p-6 sm:p-8 border"
          style={{
            background: "linear-gradient(135deg, hsl(36 100% 4% / 0.98), hsl(263 50% 8% / 0.98))",
            borderColor: "hsl(var(--gold) / 0.4)",
            boxShadow: "0 0 50px hsl(var(--gold) / 0.3), inset 0 0 30px hsl(var(--gold) / 0.05)",
          }}
        >
          {/* Hat header */}
          <div className="text-center mb-4">
            <div
              className={`text-6xl sm:text-7xl inline-block ${sorting ? "animate-bounce" : ""}`}
              style={{ filter: "drop-shadow(0 0 15px hsl(var(--gold) / 0.6))", animation: sorting ? "wiggle 0.4s ease-in-out infinite" : undefined }}
            >
              🎩
            </div>
            <h3 className="font-decorative text-xl sm:text-2xl text-gradient-gold mt-2">The Sorting Hat</h3>
          </div>

          {!result && !sorting && (
            <>
              {/* Progress */}
              <div className="h-1 bg-gold/10 mb-6 overflow-hidden">
                <div
                  className="h-full transition-all duration-500"
                  style={{ width: `${progress}%`, background: "linear-gradient(90deg, hsl(var(--gold-dark)), hsl(var(--gold-light)))" }}
                />
              </div>
              <p className="font-cinzel text-[0.65rem] tracking-[0.3em] uppercase text-gold-dark text-center mb-2">
                Question {step + 1} / {QUESTIONS.length}
              </p>
              <p className="font-fell italic text-parchment text-center text-base sm:text-lg mb-6 leading-relaxed">
                "{current.q}"
              </p>
              <div className="flex flex-col gap-2.5">
                {current.options.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => choose(opt.house)}
                    className="font-cinzel text-[0.7rem] sm:text-xs tracking-wider uppercase text-parchment-dark hover:text-gold-light px-4 py-3 border text-left transition-all hover:translate-x-1 hover:bg-gold/5 cursor-none"
                    style={{ borderColor: "hsl(var(--gold) / 0.25)", background: "hsl(var(--gold-dark) / 0.04)" }}
                  >
                    ✦ {opt.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {sorting && (
            <div className="py-10 text-center">
              <p className="font-fell italic text-gold-light text-lg sm:text-xl animate-pulse">
                "Hmm... difficult, very difficult..."
              </p>
              <div className="flex justify-center gap-2 mt-6">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="text-2xl"
                    style={{ animation: `bounce 0.6s ease infinite ${i * 0.15}s` }}
                  >
                    ✦
                  </span>
                ))}
              </div>
            </div>
          )}

          {result && (
            <div className="text-center py-4 animate-fade-in">
              <p className="font-cinzel text-[0.7rem] tracking-[0.4em] uppercase text-gold-dark mb-3">You belong in...</p>
              <div
                className="text-7xl sm:text-8xl mb-3 inline-block"
                style={{
                  filter: `drop-shadow(0 0 30px hsl(${HOUSE_DATA[result].color} / 0.8))`,
                  animation: "spell-appear 0.8s ease-out, float-crest 4s ease-in-out infinite 0.8s",
                }}
              >
                {HOUSE_DATA[result].emoji}
              </div>
              <h2
                className="font-decorative text-3xl sm:text-4xl mb-2"
                style={{ color: `hsl(${HOUSE_DATA[result].color})`, textShadow: `0 0 30px hsl(${HOUSE_DATA[result].color} / 0.6)` }}
              >
                {HOUSE_DATA[result].name}
              </h2>
              <p className="font-cinzel text-[0.7rem] tracking-[0.3em] uppercase text-gold mb-4">
                {HOUSE_DATA[result].trait}
              </p>
              <p className="font-fell italic text-parchment-dark text-sm sm:text-base mb-6 px-2">
                "{HOUSE_DATA[result].quote}"
              </p>
              <button
                onClick={reset}
                className="font-cinzel text-[0.7rem] tracking-[0.2em] uppercase text-ink px-6 py-2.5 bg-gradient-gold clip-hex-sm hover:brightness-110 transition-all cursor-none"
              >
                ✦ Sort Again
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SortingHat;
