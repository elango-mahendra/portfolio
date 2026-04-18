import { useEffect, useState } from "react";
import EntryPage from "@/components/wizard/EntryPage";
import DuelTransition from "@/components/wizard/DuelTransition";
import Navbar from "@/components/wizard/Navbar";
import Hero from "@/components/wizard/Hero";
import About from "@/components/wizard/About";
import Skills from "@/components/wizard/Skills";
import Projects from "@/components/wizard/Projects";
import Experience from "@/components/wizard/Experience";
import Contact from "@/components/wizard/Contact";
import Footer from "@/components/wizard/Footer";
import StarsCanvas from "@/components/wizard/StarsCanvas";
import CustomCursor from "@/components/wizard/CustomCursor";
import FlyingBats from "@/components/wizard/FlyingBats";
import GoldenSnitch from "@/components/wizard/GoldenSnitch";
import useScrollReveal from "@/hooks/useScrollReveal";

const Index = () => {
  const [entered, setEntered] = useState(false);     // entry page dismissed
  const [dueling, setDueling] = useState(false);     // duel transition playing
  const [revealed, setRevealed] = useState(false);   // main app visible

  // Lock scroll while entry/duel is on screen
  useEffect(() => {
    const locked = !entered || dueling;
    document.body.style.overflow = locked ? "hidden" : "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [entered, dueling]);

  // Scroll-reveal that works BOTH directions (replays on scroll up)
  useScrollReveal(0.18);

  // SEO
  useEffect(() => {
    document.title = "Elango M — Wizarding Developer Portfolio";
    const setMeta = (name: string, content: string) => {
      let m = document.querySelector(`meta[name="${name}"]`);
      if (!m) {
        m = document.createElement("meta");
        m.setAttribute("name", name);
        document.head.appendChild(m);
      }
      m.setAttribute("content", content);
    };
    setMeta("description", "Elango M — Full Stack Developer from Coimbatore. React, Node.js, Python & MongoDB. A magical developer portfolio inspired by the Wizarding World.");
  }, []);

  return (
    <>
      {/* Always-on magical FX (under entry page when shown) */}
      <StarsCanvas />
      <CustomCursor />

      {!entered && (
        <EntryPage
          onEnter={() => {
            setEntered(true);
            setDueling(true);
          }}
        />
      )}

      {dueling && (
        <DuelTransition
          onComplete={() => {
            setDueling(false);
            setRevealed(true);
          }}
        />
      )}

      <div className={`relative z-[1] transition-opacity duration-[1200ms] ${revealed ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <FlyingBats count={5} />
        <GoldenSnitch />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
