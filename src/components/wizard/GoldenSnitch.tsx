/**
 * Golden Snitch — flits around the page in a long looping path, wings buzzing.
 */
const GoldenSnitch = () => {
  return (
    <div className="fixed top-[15%] left-[5%] z-[2] pointer-events-none animate-snitch-fly" style={{ filter: "drop-shadow(0 0 12px hsl(var(--gold-light)))" }}>
      <div className="relative">
        {/* Left wing */}
        <div
          className="absolute right-[14px] top-1/2 -translate-y-1/2 origin-right animate-snitch-wing"
          style={{
            width: 24,
            height: 14,
            background: "linear-gradient(90deg, hsl(var(--gold-light) / 0.9), hsl(var(--gold-light) / 0.05))",
            clipPath: "polygon(100% 50%, 0 0, 20% 50%, 0 100%)",
          }}
        />
        {/* Right wing */}
        <div
          className="absolute left-[14px] top-1/2 -translate-y-1/2 origin-left animate-snitch-wing"
          style={{
            width: 24,
            height: 14,
            background: "linear-gradient(-90deg, hsl(var(--gold-light) / 0.9), hsl(var(--gold-light) / 0.05))",
            clipPath: "polygon(0 50%, 100% 0, 80% 50%, 100% 100%)",
            animationDelay: "0.06s",
          }}
        />
        {/* Body */}
        <div
          className="relative w-4 h-4 rounded-full"
          style={{
            background: "radial-gradient(circle at 30% 30%, hsl(var(--gold-light)), hsl(var(--gold)) 50%, hsl(var(--gold-dark)) 100%)",
            boxShadow: "inset -2px -2px 3px hsl(var(--gold-dark)), 0 0 8px hsl(var(--gold))",
          }}
        />
      </div>
    </div>
  );
};

export default GoldenSnitch;
