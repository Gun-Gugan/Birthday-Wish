import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

export default function PhotoFrame({ photo, tilt }) {
  const [missing, setMissing] = useState(false);
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const driftY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 20 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 10);
    rotateY.set(px * 10);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.figure
      ref={frameRef}
      initial={{ opacity: 0, y: 38, rotate: tilt * 1.8 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
      style={{ y: driftY, rotateX: springX, rotateY: springY, transformPerspective: 900 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="polaroid mx-auto my-24 max-w-[20.5rem]"
    >
      <span className="washi-tape" aria-hidden="true" />
      <div className="photo-mat aspect-[4/5]">
        {missing ? (
          <div className="w-full h-full grid place-items-center bg-[#ece4d7] p-8 text-center text-[#6e596e]">
            <div className="flex flex-col items-center gap-3">
              <svg viewBox="0 0 24 24" className="w-8 h-8 opacity-55" fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <circle cx="9" cy="10" r="1.6" />
                <path d="m21 16-5-5-6 6-2-2-5 5" />
              </svg>
              <span className="engraved text-[0.62rem] tracking-[0.22em]">Photograph</span>
              <span className="italic text-base opacity-80">Add {photo.src} to public/</span>
            </div>
          </div>
        ) : (
          <img
            src={photo.src}
            alt={photo.caption}
            onError={() => setMissing(true)}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <figcaption className="font-normal italic text-[1.45rem] text-center py-4 text-[#3b293f]">
        {photo.caption}
      </figcaption>
    </motion.figure>
  );
}

