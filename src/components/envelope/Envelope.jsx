import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { UNLOCK, TIMER_ON } from "../../config.js";
import { seeded } from "../../utils/seeded.js";
import WaxSeal from "./WaxSeal.jsx";

export default function Envelope({ onOpen, lifted, onStartAudio }) {
  const sheet = useRef(null);
  const [opening, setOpening] = useState(false);
  const [now, setNow] = useState(Date.now());
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const envRotateX = useSpring(tiltX, { stiffness: 140, damping: 18 });
  const envRotateY = useSpring(tiltY, { stiffness: 140, damping: 18 });

  const handleEnvMove = (e) => {
    if (opening) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - py) * 14);
    tiltY.set((px - 0.5) * 16);
    e.currentTarget.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };

  const handleEnvLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const left = TIMER_ON ? Math.max(0, UNLOCK - now) : 0;
  const locked = left > 0;
  const peek = opening && locked;
  const go = opening && !locked;

  const s = Math.ceil(left / 1000);
  const time = [
    [Math.floor(s / 86400), "Days"],
    [Math.floor(s / 3600) % 24, "Hrs"],
    [Math.floor(s / 60) % 60, "Min"],
    [s % 60, "Sec"],
  ];

  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;

  useEffect(() => {
    if (!go) return;
    const t = setTimeout(() => {
      const el = sheet.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const width = el.offsetWidth;
      const height = el.offsetHeight;
      onOpenRef.current({
        width,
        height,
        left: box.left + (box.width - width) / 2,
        top: box.top + (box.height - height) / 2,
      });
    }, 3000);
    return () => clearTimeout(t);
  }, [go]);

  const motes = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${(seeded(i + 50) * 90 + 5).toFixed(1)}%`,
        top: `${(seeded(i + 80) * 85 + 10).toFixed(1)}%`,
        dur: 3.8 + seeded(i + 120) * 3,
        delay: seeded(i + 150) * 3.5,
      })),
    []
  );

  const handleOpen = () => {
    onStartAudio();
    setOpening(true);
  };

  return (
    <motion.main
      animate={{ opacity: lifted ? 0 : 1 }}
      transition={{ duration: 1.15 }}
      className={`min-h-screen flex flex-col items-center justify-center ${peek ? "gap-3 py-6" : "gap-7 py-12"} px-5 text-center overflow-hidden`}
    >
      <AnimatePresence mode="wait">
        {!peek ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: go ? 0 : 1, y: go ? -22 : 0 }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.35 } }}
            transition={{ duration: 0.75 }}
            className="flex flex-col items-center gap-2"
          >
            <p className="engraved text-[0.7rem] text-[#d9be88]/75">A private keepsake</p>
            <p className="script text-[clamp(2.5rem,11vw,4rem)] whitespace-nowrap">For my rarest one…</p>
          </motion.div>
        ) : (
          <motion.div
            key="peek-note"
            className="note"
            role="status"
            initial={{ opacity: 0, y: 80, scale: 0.55, rotate: -4 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            transition={{ delay: 0.25, type: "spring", duration: 1.15, bounce: 0.24 }}
          >
            <p className="engraved text-[0.65rem] text-[#8f6b32] mb-2">Sealed Until Your Day</p>
            <div className="hairline mx-auto mb-3.5" />
            <p className="italic text-[1.06rem] sm:text-[1.16rem] leading-[1.58] text-[#2f2035]">
              I didn’t forget your birthday. How could I? Some surprises deserve their perfect moment, so wait for your day. I’ve kept a piece of my heart in here, so kindly wait until the timer ends.
            </p>
            <p className="italic text-[0.98rem] sm:text-[1.06rem] text-right mt-3 text-[#7a2138]">— Your best friend, Guganraj</p>

            <div className="mt-4 pt-3.5 border-t border-[#b08b49]/30 flex justify-center gap-4 sm:gap-5" role="timer">
              {time.map(([n, label]) => (
                <div key={label} className="min-w-[2.85rem]">
                  <motion.span
                    key={n}
                    initial={{ opacity: 0.5, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="block text-[1.65rem] sm:text-[1.9rem] leading-none font-medium tabular-nums text-[#2a1e2e]"
                  >
                    {String(n).padStart(2, "0")}
                  </motion.span>
                  <span className="engraved text-[0.54rem] text-[#8f6b32] block mt-1">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`env-stage ${peek ? "mt-8 mb-0 p-4" : "my-2"}`}>
        <motion.span
          className="halo"
          animate={{ scale: [1, 1.14, 1], opacity: [0.45, 0.78, 0.45] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
        />
        <span className="env-shadow" aria-hidden="true" />

        {motes.map((m) => (
          <motion.span
            key={m.id}
            className="spark"
            style={{ left: m.left, top: m.top }}
            animate={{ y: [0, -34], opacity: [0, 0.85, 0], scale: [0.6, 1.1, 0.5] }}
            transition={{ repeat: Infinity, duration: m.dur, delay: m.delay, ease: "easeInOut" }}
          />
        ))}

        <motion.button
          type="button"
          aria-label="Open your letter"
          onClick={handleOpen}
          onMouseMove={handleEnvMove}
          onMouseLeave={handleEnvLeave}
          className="env"
          style={{ rotateX: opening ? 0 : envRotateX, rotateY: opening ? 0 : envRotateY, transformPerspective: 950 }}
          animate={
            go
              ? { rotate: [0, -8, -4], scale: [1, 1.04, 1.06], y: 34 }
              : peek
                ? { scale: 0.68, y: 12, rotate: -3 }
                : { y: [0, -9, 0], rotate: [-1.2, 1.2, -1.2] }
          }
          transition={
            go
              ? { duration: 2.8, ease: [0.22, 1, 0.36, 1] }
              : peek
                ? { duration: 1.1, type: "spring", bounce: 0.25 }
                : { repeat: Infinity, duration: 5.2, ease: "easeInOut" }
          }
        >
          <span className="env-inner" aria-hidden="true" />

          {/* Rising invitation sheet inside envelope (wrapped so translateZ never resets) */}
          <span className="sheet-layer">
            <motion.span
              ref={sheet}
              className="sheet"
              style={{ visibility: lifted ? "hidden" : "visible" }}
              animate={{ y: go ? "-68%" : peek ? "-42%" : 0 }}
              transition={{ delay: go ? 1.55 : 0.45, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="sheet-mark">My Rarest One</span>
            </motion.span>
          </span>

          {/* Front cotton-rag pocket folds */}
          <span className="front-layer" aria-hidden="true">
            <svg className="front" viewBox="0 0 300 200">
              <defs>
                <linearGradient id="leftFold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#efe4cd" />
                  <stop offset="100%" stopColor="#dcc9a7" />
                </linearGradient>
                <linearGradient id="rightFold" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ebdec4" />
                  <stop offset="100%" stopColor="#d7c29e" />
                </linearGradient>
                <linearGradient id="bottomFold" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f8f0df" />
                  <stop offset="55%" stopColor="#ebdec5" />
                  <stop offset="100%" stopColor="#d9c4a1" />
                </linearGradient>
              </defs>
              <path d="M0 0 L150 110 L0 200 Z" fill="url(#leftFold)" />
              <path d="M300 0 L150 110 L300 200 Z" fill="url(#rightFold)" />
              <path d="M0 200 L150 96 L300 200 Z" fill="url(#bottomFold)" stroke="#c3aa82" strokeWidth="1" />
              <path d="M0 200 L150 97 L300 200" fill="none" stroke="rgba(255,252,244,0.65)" strokeWidth="0.8" />
            </svg>
          </span>

          {/* Vintage corner postmark */}
          <span className="env-stamp" aria-hidden="true">09<br />JAN</span>

          {/* Top beveled flap with 3D unfold */}
          <motion.span
            className="flap-wrap"
            initial={{ rotateX: 0, zIndex: 8, z: 6 }}
            animate={{ rotateX: opening ? 180 : 0, zIndex: opening ? 0 : 8, z: opening ? -2 : 6 }}
            transition={{ delay: 0.45, duration: 1.05, ease: [0.42, 0, 0.25, 1], zIndex: { delay: 0.8 }, z: { delay: 0.45, duration: 0.4 } }}
          >
            <svg className="flap-face" viewBox="0 0 300 116" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="flapOuter" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f4ead6" />
                  <stop offset="68%" stopColor="#e5d4b5" />
                  <stop offset="100%" stopColor="#d4be98" />
                </linearGradient>
              </defs>
              <path d="M0 0 L300 0 L150 115 Z" fill="url(#flapOuter)" stroke="#c4ab83" strokeWidth="1" />
              <path d="M12 4 L288 4 L150 106 Z" fill="none" stroke="rgba(176,139,73,0.28)" strokeWidth="0.8" />
            </svg>
            <svg className="flap-face flap-back" viewBox="0 0 300 116" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="flapInner" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#9d7d55" />
                  <stop offset="100%" stopColor="#c7ab82" />
                </linearGradient>
              </defs>
              {/* Pointed upward here so rotateX(180deg) aligns it to the hinge */}
              <path d="M0 116 L300 116 L150 0 Z" fill="url(#flapInner)" stroke="#b39368" strokeWidth="1" />
            </svg>
          </motion.span>

          <span className="env-grain-overlay" aria-hidden="true" />
          <span className="env-sheen" aria-hidden="true" />

          {/* Sculpted crimson wax seal — wrapped so Framer Motion never overrides translateZ */}
          <span className="wax-layer">
            <motion.span
              className="wax"
              animate={opening ? { scale: [1, 1.28, 0], rotate: 24, opacity: [1, 1, 0] } : { scale: 1 }}
              transition={opening ? { duration: 0.65, ease: "easeInOut" } : { duration: 0 }}
            >
              <WaxSeal />
            </motion.span>
          </span>
        </motion.button>

        {opening &&
          Array.from({ length: 24 }, (_, i) => (
            <motion.span
              key={i}
              className="spark-burst"
              style={{ left: "50%", top: "50%" }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
              animate={{
                x: Math.cos((i / 24) * Math.PI * 2) * (95 + (i % 4) * 28),
                y: Math.sin((i / 24) * Math.PI * 2) * (75 + (i % 4) * 24),
                opacity: 0,
                scale: 1.5,
              }}
              transition={{ delay: 0.4, duration: 1.55, ease: "easeOut" }}
            >
              ✦
            </motion.span>
          ))}
      </div>

      <motion.p
        animate={{ opacity: go ? 0 : 0.82 }}
        className="engraved text-[0.72rem] text-[#e6c687]"
      >
        {peek ? "See you on January 9 · 12:00 AM" : "Tap the wax seal to open"}
      </motion.p>
    </motion.main>
  );
}

