import { useEffect } from "react";

/**
 * Scroll-reveal observer that adds .visible when element enters
 * AND removes it when it leaves — so animations replay on scroll up.
 * Targets every `.reveal` in the document.
 */
export default function useScrollReveal(threshold = 0.18) {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
          } else {
            e.target.classList.remove("visible");
          }
        });
      },
      { threshold }
    );

    const attach = () => {
      document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    };
    // Attach on next frame so newly-mounted nodes are present
    const id = requestAnimationFrame(attach);

    // Re-attach when DOM grows (lazy sections)
    const mo = new MutationObserver(() => {
      document.querySelectorAll(".reveal:not([data-reveal-bound])").forEach((el) => {
        el.setAttribute("data-reveal-bound", "1");
        obs.observe(el);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(id);
      mo.disconnect();
      obs.disconnect();
    };
  }, [threshold]);
}
