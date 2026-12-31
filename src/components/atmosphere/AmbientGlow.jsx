import { motion, useScroll, useTransform } from "framer-motion";

export default function AmbientGlow() {
  const { scrollYProgress } = useScroll();
  const color = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [
      "radial-gradient(circle, rgba(130, 120, 210, 0.16), transparent 68%)",
      "radial-gradient(circle, rgba(190, 126, 175, 0.18), transparent 68%)",
      "radial-gradient(circle, rgba(235, 182, 108, 0.2), transparent 68%)",
      "radial-gradient(circle, rgba(226, 134, 118, 0.24), transparent 68%)",
    ]
  );

  return (
    <motion.div
      className="ambient-glow"
      style={{ background: color }}
      animate={{ scale: [0.96, 1.05, 0.96] }}
      transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
      aria-hidden="true"
    />
  );
}

