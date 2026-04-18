const Ornament = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center gap-4 justify-center my-6 ${className}`}>
    <div className="ornament-line flex-1 max-w-[200px]" />
    <div className="w-2 h-2 bg-gold rotate-45" style={{ boxShadow: "0 0 10px hsl(var(--gold))" }} />
    <div className="ornament-line-r flex-1 max-w-[200px]" />
  </div>
);

export default Ornament;
