import { useEffect, useRef } from "react";

export default function StardustTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = [];
    let lastX = 0;
    let lastY = 0;
    const spawn = (x, y) => {
      if (Math.hypot(x - lastX, y - lastY) < 9) return;
      lastX = x;
      lastY = y;
      if (particles.length > 48) particles.shift();
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.25 - Math.random() * 0.55,
        r: 0.9 + Math.random() * 1.4,
        life: 1,
      });
    };

    const onMouse = (e) => spawn(e.clientX, e.clientY);
    const onTouch = (e) => {
      const t = e.touches[0];
      if (t) spawn(t.clientX, t.clientY);
    };
    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });

    let rafId;
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.018;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 222, 176, ${(p.life * 0.65).toFixed(3)})`;
        ctx.shadowColor = "rgba(243, 206, 132, 0.7)";
        ctx.shadowBlur = 8;
        ctx.fill();
      }
      rafId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  return <canvas ref={canvasRef} className="stardust-canvas" aria-hidden="true" />;
}

