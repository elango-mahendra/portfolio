import Ornament from "./Ornament";

const Footer = () => (
  <footer className="bg-black border-t py-8 text-center" style={{ borderColor: "hsl(var(--gold) / 0.15)" }}>
    <Ornament className="!my-3" />
    <p className="font-cinzel text-[0.7rem] tracking-[0.3em] uppercase text-gold-dark">
      ✦ Crafted with magic & muggle technology · {new Date().getFullYear()} ✦
    </p>
    <p className="font-fell italic text-gold-dark/60 text-sm mt-3 max-w-2xl mx-auto px-6">
      "Happiness can be found even in the darkest of times, if one only remembers to turn on the light." — A.P.W.B. Dumbledore
    </p>
  </footer>
);

export default Footer;
