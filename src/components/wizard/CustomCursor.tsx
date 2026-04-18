import { useEffect, useRef } from "react";

/**
 * Custom golden cursor + trailing ring + sparkle burst on click.
 * Hidden on touch devices (cursor still hidden via CSS).
 */
const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    };

    const animate = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(animate);
    };
    animate();

    const enter = () => {
      dot.style.width = "20px";
      dot.style.height = "20px";
      dot.style.background = "hsl(var(--gold-light))";
      ring.style.width = "60px";
      ring.style.height = "60px";
      ring.style.borderColor = "hsl(var(--gold-light) / 0.7)";
    };
    const leave = () => {
      dot.style.width = "12px";
      dot.style.height = "12px";
      dot.style.background = "hsl(var(--gold))";
      ring.style.width = "40px";
      ring.style.height = "40px";
      ring.style.borderColor = "hsl(var(--gold) / 0.4)";
    };

    const interactiveSelector = "a, button, [data-cursor='hover']";
    const attach = () => {
      document.querySelectorAll(interactiveSelector).forEach((el) => {
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
      });
    };
    attach();
    const mo = new MutationObserver(attach);
    mo.observe(document.body, { childList: true, subtree: true });

    const click = (e: MouseEvent) => {
      // Spell flash via custom event
      const flash = document.getElementById("spell-flash");
      if (flash) {
        flash.style.setProperty("--cx", `${(e.clientX / window.innerWidth) * 100}%`);
        flash.style.setProperty("--cy", `${(e.clientY / window.innerHeight) * 100}%`);
        flash.classList.add("active");
        setTimeout(() => flash.classList.remove("active"), 300);
      }
      // Spawn 10 sparkles
      for (let i = 0; i < 10; i++) {
        const s = document.createElement("div");
        const angle = (i / 10) * Math.PI * 2;
        const dist = 40 + Math.random() * 50;
        s.style.cssText = `
          position:fixed;width:5px;height:5px;border-radius:50%;
          background:${Math.random() > 0.5 ? "hsl(41,80%,72%)" : "hsl(45,49%,54%)"};
          box-shadow:0 0 8px hsl(45,49%,54%);
          left:${e.clientX}px;top:${e.clientY}px;
          z-index:99999;pointer-events:none;
          transform:translate(-50%,-50%);
          transition:transform 0.7s cubic-bezier(.22,1,.36,1), opacity 0.7s ease;
        `;
        document.body.appendChild(s);
        requestAnimationFrame(() => {
          s.style.transform = `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist}px))`;
          s.style.opacity = "0";
        });
        setTimeout(() => s.remove(), 800);
      }
    };

    document.addEventListener("mousemove", move);
    document.addEventListener("click", click);
    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("click", click);
      mo.disconnect();
    };
  }, []);

  return (
    <>
      <div id="spell-flash" className="fixed inset-0 pointer-events-none z-[9000] opacity-0 transition-opacity duration-150"
        style={{
          background: "radial-gradient(ellipse at var(--cx, 50%) var(--cy, 50%), hsl(45 49% 54% / 0.35) 0%, transparent 60%)",
        }} />
      <style>{`
        #spell-flash.active { opacity: 1; }
      `}</style>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-[99999] transition-[width,height,background] duration-200"
        style={{ background: "hsl(var(--gold))", boxShadow: "0 0 12px hsl(var(--gold)), 0 0 24px hsl(var(--gold-light))" }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border pointer-events-none z-[99998] transition-[width,height,border-color] duration-200"
        style={{ borderColor: "hsl(var(--gold) / 0.4)" }}
      />
    </>
  );
};

export default CustomCursor;
