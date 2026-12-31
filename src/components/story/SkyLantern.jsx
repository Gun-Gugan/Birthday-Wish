import { motion } from "framer-motion";
import { seeded } from "../../utils/seeded.js";

export default function SkyLantern({ index, runId }) {
  const r1 = seeded(index * 17 + 3);
  const r2 = seeded(index * 23 + 11);
  const r3 = seeded(index * 31 + 19);
  const scale = 0.55 + r1 * 0.7;
  const width = 42 * scale;
  const height = 58 * scale;
  const left = `${(4 + r2 * 90).toFixed(1)}%`;
  const duration = 9.5 + r3 * 6.5;
  const delay = index * 0.28 + r1 * 0.4;
  const sway = (index % 2 ? 1 : -1) * (22 + r2 * 40);

  return (
    <motion.span
      key={`${runId}-${index}`}
      className="lantern"
      style={{
        left,
        width,
        height,
        opacity: 0,
        filter: scale < 0.72 ? "blur(0.8px)" : "none",
      }}
      initial={{ y: 0, x: 0, opacity: 0 }}
      animate={{
        y: "-125vh",
        x: [0, sway * 0.5, -sway * 0.35, sway],
        opacity: [0, 0.92, 0.9, 0.25],
      }}
      transition={{ duration, delay, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <span className="lantern-glow" />
      <svg viewBox="0 0 60 82" className="w-full h-full relative" style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id={`lanBody-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d96b38" stopOpacity="0.88" />
            <stop offset="45%" stopColor="#f5ab52" stopOpacity="0.94" />
            <stop offset="82%" stopColor="#ffe79e" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#fff8d6" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M12 10 Q30 2 48 10 Q56 36 46 66 Q30 74 14 66 Q4 36 12 10 Z"
          fill={`url(#lanBody-${index})`}
        />
        <path d="M18 11 Q16 38 19 66" fill="none" stroke="rgba(130, 58, 22, 0.22)" strokeWidth="0.9" />
        <path d="M30 6 V70" fill="none" stroke="rgba(130, 58, 22, 0.2)" strokeWidth="0.9" />
        <path d="M42 11 Q44 38 41 66" fill="none" stroke="rgba(130, 58, 22, 0.22)" strokeWidth="0.9" />
        <ellipse cx="30" cy="67" rx="14" ry="3" fill="rgba(105, 48, 18, 0.32)" />
      </svg>
      <span className="lantern-flame" />
    </motion.span>
  );
}

