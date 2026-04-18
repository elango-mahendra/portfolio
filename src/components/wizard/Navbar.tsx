import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Spellbook" },
  { href: "#projects", label: "Artifacts" },
  { href: "#experience", label: "Chronicle" },
  { href: "#contact", label: "Owlery" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 inset-x-0 z-[500] flex items-center justify-between px-3 sm:px-6 md:px-12 py-3 sm:py-4 backdrop-blur-md transition-shadow duration-300"
      style={{
        background: "linear-gradient(180deg, hsl(var(--background) / 0.97) 0%, hsl(var(--background) / 0.85) 100%)",
        borderBottom: "1px solid hsl(var(--gold) / 0.25)",
        boxShadow: scrolled ? "0 4px 30px hsl(var(--gold) / 0.12)" : "none",
      }}
    >
      <a href="#hero" className="font-decorative text-sm sm:text-base md:text-lg text-gradient-gold cursor-none whitespace-nowrap">
        ✦ E.M Wizard ✦
      </a>
      <ul className="flex items-center gap-2 sm:gap-3 md:gap-8 list-none">
        {NAV_ITEMS.map((item) => (
          <li key={item.href} className="hidden sm:block">
            <a
              href={item.href}
              className="font-cinzel text-[0.6rem] md:text-[0.75rem] tracking-[0.15em] md:tracking-[0.2em] uppercase text-parchment-dark hover:text-gold-light transition-colors relative group cursor-none"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
        ))}
        <li>
          <a
            href="/Elango-M-Resume.pdf"
            download="Elango-M-Resume.pdf"
            className="inline-flex font-cinzel text-[0.55rem] sm:text-[0.65rem] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-ink px-3 sm:px-4 py-1.5 bg-gradient-gold clip-hex-sm hover:brightness-110 transition-all cursor-none"
          >
            📜 Resume
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
