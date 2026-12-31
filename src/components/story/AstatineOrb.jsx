import { motion } from "framer-motion";
import { rise } from "../../utils/motion.js";

const RINGS = [
  { size: 280, tiltX: 72, tiltY: 18, dur: 18, dashed: false },
  { size: 245, tiltX: 68, tiltY: -48, dur: 14, dashed: true },
  { size: 215, tiltX: 76, tiltY: 62, dur: 22, dashed: false },
];

export default function AstatineOrb() {
  return (
    <motion.div {...rise} className="astrolabe mx-auto mb-10">
      {RINGS.map((r, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            width: r.size,
            height: r.size,
            transform: `rotateX(${r.tiltX}deg) rotateY(${r.tiltY}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <motion.div
            className={`orbit-ring ${r.dashed ? "dashed" : ""}`}
            style={{ width: r.size, height: r.size }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: r.dur, ease: "linear" }}
          >
            <span className="electron" />
          </motion.div>
        </div>
      ))}

      <motion.div
        className="orb-core"
        animate={{ scale: [1, 1.035, 1] }}
        transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
      >
        <div className="text-center leading-none">
          <div className="engraved text-[0.72rem] tracking-[0.2em] text-[#4e2a2d] mb-1">85</div>
          <div className="text-[3.65rem] font-medium tracking-tight text-[#2b1530]">At</div>
          <div className="engraved text-[0.52rem] tracking-[0.26em] text-[#4e2a2d] mt-1">Astatine</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

