import { useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { seeded } from "../../utils/seeded.js";

export default function Sky() {
  const { scrollYProgress } = useScroll();
  const bg = useTransform(scrollYProgress, [0, 0.45, 0.8, 1], ["#070815", "#131029", "#281533", "#421c38"]);

  const stars = useMemo(() => {
    const tints = ["#ffffff", "#fff6e3", "#e8eefc", "#fcead0"];
    return Array.from({ length: 115 }, (_, i) => {
      const r1 = seeded(i + 1);
      const r2 = seeded(i + 201);
      const r3 = seeded(i + 401);
      const r4 = seeded(i + 601);
      const bright = r3 > 0.88;
      const size = bright ? 2.2 + r4 * 1.4 : 0.8 + r4 * 1.3;
      return {
        id: i,
        left: `${(r1 * 100).toFixed(2)}%`,
        top: `${(r2 * 100).toFixed(2)}%`,
        size,
        color: tints[Math.floor(r3 * tints.length)],
        dur: `${(2.8 + r4 * 4.5).toFixed(2)}s`,
        delay: `${(r1 * 5).toFixed(2)}s`,
        minOp: (0.1 + r3 * 0.2).toFixed(2),
        maxOp: (bright ? 0.98 : 0.45 + r4 * 0.42).toFixed(2),
        bright,
      };
    });
  }, []);

  return (
    <>
      <motion.div className="sky" style={{ backgroundColor: bg }} aria-hidden="true">
        <div className="nebula" />
        {stars.map((s) => (
          <span
            key={s.id}
            className={`star ${s.bright ? "bright" : ""}`}
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              backgroundColor: s.color,
              "--dur": s.dur,
              "--min-op": s.minOp,
              "--max-op": s.maxOp,
              animationDelay: s.delay,
            }}
          />
        ))}
        <span className="shooting-star" style={{ top: "14%", right: "-4%", "--sdur": "13s", "--sdelay": "2s" }} />
        <span className="shooting-star" style={{ top: "36%", right: "10%", "--sdur": "17s", "--sdelay": "9s" }} />
      </motion.div>
      <div className="vignette" aria-hidden="true" />
    </>
  );
}

