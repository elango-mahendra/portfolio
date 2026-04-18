import { useEffect, useRef } from "react";

/**
 * Twinkling stars + occasional shooting stars rendered on a fixed canvas.
 */
const StarsCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stars: { x: number; y: number; r: number; speed: number; phase: number }[] = [];
    let shooting: { x: number; y: number; vx: number; vy: number; life: number; alpha: number }[] = [];
    let frame = 0;
    let raf = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = Array.from({ length: 250 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        speed: Math.random() * 0.008 + 0.002,
        phase: Math.random() * Math.PI * 2,
      }));
    };
    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      stars.forEach((s) => {
        s.phase += s.speed;
        const a = ((Math.sin(s.phase) + 1) / 2) * 0.8 + 0.1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,208,128,${a})`;
        ctx.fill();
      });

      if (frame % 180 === 0) {
        const angle = ((Math.random() * 30 + 15) * Math.PI) / 180;
        shooting.push({
          x: Math.random() * canvas.width * 0.7,
          y: Math.random() * canvas.height * 0.4,
          vx: Math.cos(angle) * 8,
          vy: Math.sin(angle) * 8,
          life: 0,
          alpha: 1,
        });
      }

      shooting = shooting.filter((ss) => ss.life < 60);
      shooting.forEach((ss) => {
        ss.life++;
        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.alpha = 1 - ss.life / 60;
        const grad = ctx.createLinearGradient(ss.x - ss.vx * 8, ss.y - ss.vy * 8, ss.x, ss.y);
        grad.addColorStop(0, "rgba(240,208,128,0)");
        grad.addColorStop(1, `rgba(240,208,128,${ss.alpha})`);
        ctx.beginPath();
        ctx.moveTo(ss.x - ss.vx * 8, ss.y - ss.vy * 8);
        ctx.lineTo(ss.x, ss.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
};

export default StarsCanvas;
