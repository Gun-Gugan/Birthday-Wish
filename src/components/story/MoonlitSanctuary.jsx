import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MoonlitSanctuary() {
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(".sanctuary-moon", {
        y: -26,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top center",
          end: "bottom top",
          scrub: 0.9,
        },
      });
      gsap.to(".sanctuary-hill", {
        y: 14,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top center",
          end: "bottom top",
          scrub: 0.9,
        },
      });
      gsap.to(".sanctuary-castle", {
        y: 28,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top center",
          end: "bottom top",
          scrub: 0.9,
        },
      });
      gsap.to(".sanctuary-window", {
        opacity: 0.55,
        duration: 2.2,
        stagger: { each: 0.25, repeat: -1, yoyo: true, from: "random" },
        ease: "sine.inOut",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <svg ref={rootRef} viewBox="0 0 640 240" className="w-full max-w-xl" aria-hidden="true">
      <defs>
        <radialGradient id="moonCorona" cx="50%" cy="42%" r="48%">
          <stop offset="0%" stopColor="rgba(255, 240, 200, 0.36)" />
          <stop offset="38%" stopColor="rgba(240, 206, 146, 0.14)" />
          <stop offset="72%" stopColor="rgba(160, 110, 150, 0.04)" />
          <stop offset="100%" stopColor="rgba(160, 110, 150, 0)" />
        </radialGradient>
        <radialGradient id="moonDisk" cx="38%" cy="34%" r="65%">
          <stop offset="0%" stopColor="#fffdf4" />
          <stop offset="52%" stopColor="#f8e8c3" />
          <stop offset="86%" stopColor="#e5c68f" />
          <stop offset="100%" stopColor="#cfa96c" />
        </radialGradient>
        <linearGradient id="mistBand" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(248, 224, 182, 0)" />
          <stop offset="65%" stopColor="rgba(248, 224, 182, 0.09)" />
          <stop offset="100%" stopColor="rgba(18, 12, 34, 0.25)" />
        </linearGradient>
        <linearGradient id="distantHill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#17122b" />
          <stop offset="100%" stopColor="#090717" />
        </linearGradient>
      </defs>

      <g className="sanctuary-moon" style={{ transformOrigin: "320px 92px" }}>
        <circle cx="320" cy="96" r="118" fill="url(#moonCorona)" />
        <circle cx="320" cy="92" r="46" fill="url(#moonDisk)" />
        <circle cx="306" cy="80" r="8" fill="rgba(182, 148, 96, 0.16)" />
        <circle cx="336" cy="100" r="11" fill="rgba(182, 148, 96, 0.14)" />
        <circle cx="318" cy="112" r="6" fill="rgba(182, 148, 96, 0.12)" />
      </g>

      <path
        className="sanctuary-hill"
        fill="url(#distantHill)"
        opacity="0.78"
        d="M0 240 V192 Q90 165 190 184 Q285 160 390 178 Q510 154 640 188 V240 Z"
      />

      <rect x="0" y="135" width="640" height="75" fill="url(#mistBand)" />

      <g className="sanctuary-castle">
        <path
          fill="#070614"
          d="M0 240 V206 Q80 198 158 202 L166 196 V164 H174 L182 128 L190 164 H198 V186 H216 V150 H224 L232 120 L240 150 H248 V176 H268 V142 H276 V150 H284 V134 H296 V100 L306 72 L316 100 V112 H324 V92 L332 62 L340 92 V112 H348 V100 L358 72 L368 100 V134 H380 V150 H388 V142 H396 V176 H416 V150 H424 L432 120 L440 150 H448 V186 H466 V164 H474 L482 128 L490 164 H498 V196 L506 202 Q575 197 640 206 V240 Z"
        />

        {[
          [180, 174, 4, 8],
          [230, 162, 4, 9],
          [304, 128, 4.5, 10],
          [330, 118, 5, 12],
          [356, 128, 4.5, 10],
          [314, 160, 4, 10],
          [346, 160, 4, 10],
          [430, 162, 4, 9],
          [480, 174, 4, 8],
        ].map(([x, y, w, h], idx) => (
          <g key={idx} className="sanctuary-window">
            <rect x={x - 1.5} y={y - 1.5} width={w + 3} height={h + 3} rx="3" fill="rgba(255, 200, 108, 0.24)" />
            <rect x={x} y={y} width={w} height={h} rx={w / 2} fill="#ffda8e" />
          </g>
        ))}
      </g>
    </svg>
  );
}

