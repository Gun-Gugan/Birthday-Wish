import { motion } from "framer-motion";
import { PHONE } from "../../config.js";
import CornerFlourishes from "../ui/CornerFlourishes.jsx";
import SkyLantern from "./SkyLantern.jsx";

export default function WishFinale({ wish, onRelease }) {
  return (
    <>
      <section className="text-center mt-28">
        <button type="button" onClick={onRelease} className="wish-btn">
          <span aria-hidden="true">✦</span>
          Release a birthday wish
          <span aria-hidden="true">✦</span>
        </button>

        {wish > 0 && (
          <motion.p
            key={wish}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1.8 }}
            className="script text-5xl sm:text-6xl mt-12"
          >
            You never have to face it alone.
          </motion.p>
        )}
      </section>

      {wish > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="paper text-center mt-20"
        >
          <CornerFlourishes />
          <p className="engraved text-[0.65rem] text-[#8f6b32] mb-4">One Last Thing</p>
          <div className="hairline mx-auto mb-6" />
          <p className="italic text-[1.32rem] leading-relaxed mb-8 text-[#36223d]">
            Once you’ve read everything, tap the call icon. It will ring me, and only then will I wish you and post your birthday story.
          </p>

          <motion.a
            href={`tel:${PHONE}`}
            aria-label="Call Guganraj"
            whileTap={{ scale: 0.92 }}
            className="call-btn"
          >
            <span className="call-ring" aria-hidden="true" />
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor" aria-hidden="true">
              <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
            </svg>
          </motion.a>
          <p className="engraved text-[0.6rem] text-[#8f6b32] mt-5 opacity-80">Call Guganraj</p>
        </motion.div>
      )}

      {wish > 0 &&
        Array.from({ length: 26 }, (_, i) => (
          <SkyLantern key={`${wish}-${i}`} index={i} runId={wish} />
        ))}
    </>
  );
}

