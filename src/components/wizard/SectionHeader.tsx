import Ornament from "./Ornament";

interface SectionHeaderProps {
  chapter: string;
  title: string;
  subtitle: string;
}

const SectionHeader = ({ chapter, title, subtitle }: SectionHeaderProps) => (
  <div className="text-center mb-16 reveal">
    <span className="font-cinzel text-[0.75rem] tracking-[0.5em] uppercase text-gold-dark block mb-3">{chapter}</span>
    <h2 className="font-decorative text-gradient-gold animate-shimmer-text leading-tight" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}>
      {title}
    </h2>
    <Ornament />
    <p className="font-fell italic text-parchment-dark text-lg max-w-2xl mx-auto">{subtitle}</p>
  </div>
);

export default SectionHeader;
