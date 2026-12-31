import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import CornerFlourishes from "../ui/CornerFlourishes.jsx";

export default function LetterOverlay({ from, onCovered, onDone }) {
  const [fading, setFading] = useState(false);
  const coveredRef = useRef(onCovered);
  const doneRef = useRef(onDone);
  coveredRef.current = onCovered;
  doneRef.current = onDone;

  useEffect(() => {
    const a = setTimeout(() => {
      window.scrollTo(0, 0);
      coveredRef.current();
      setFading(true);
    }, 3400);
    const b = setTimeout(() => doneRef.current(), 6800);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  return (
    <motion.div
      className="fullLetter"
      initial={{ ...from, rotate: -10, opacity: 1 }}
      animate={{
        left: 0,
        top: 0,
        width: window.innerWidth,
        height: window.innerHeight,
        rotate: 0,
        opacity: fading ? 0 : 1,
      }}
      transition={{
        duration: 1.7,
        ease: [0.65, 0, 0.25, 1],
        opacity: { delay: 0.7, duration: 2.4, ease: "easeInOut" },
      }}
    >
      <motion.div
        className="card"
        initial={{ opacity: 0 }}
        animate={{ opacity: fading ? 0 : 1 }}
        transition={{ delay: fading ? 0 : 1.25, duration: fading ? 0.7 : 1.25 }}
      >
        <CornerFlourishes />
        <div className="mono">At</div>
        <p className="caps">Happy Birthday</p>
        <div className="hairline" />
        <p className="name">My Rarest One</p>
        <p className="engraved text-[0.68rem] text-[#8f6b32] opacity-80 mt-2">January 9</p>
      </motion.div>
    </motion.div>
  );
}

