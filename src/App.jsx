import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";

import { PARTS } from "./letter.js";
import { startMusic, toggleMusic } from "./music.js";
import { PHOTOS, CHAPTERS, CHAPTER_LIST } from "./config.js";

import Sky from "./components/atmosphere/Sky.jsx";
import AmbientGlow from "./components/atmosphere/AmbientGlow.jsx";
import StardustTrail from "./components/atmosphere/StardustTrail.jsx";

import AudioToggle from "./components/ui/AudioToggle.jsx";
import ScrollThread from "./components/ui/ScrollThread.jsx";
import ChapterRail from "./components/ui/ChapterRail.jsx";

import Envelope from "./components/envelope/Envelope.jsx";
import LetterOverlay from "./components/envelope/LetterOverlay.jsx";

import MoonlitSanctuary from "./components/story/MoonlitSanctuary.jsx";
import ChapterSection from "./components/story/ChapterSection.jsx";
import PhotoFrame from "./components/story/PhotoFrame.jsx";
import Signature from "./components/story/Signature.jsx";
import WishFinale from "./components/story/WishFinale.jsx";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [open, setOpen] = useState(false);
  const [wish, setWish] = useState(0);
  const [letter, setLetter] = useState(null);
  const [muted, setMuted] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [activeChapter, setActiveChapter] = useState(CHAPTER_LIST[0].id);
  const lenisRef = useRef(null);

  // Smooth inertial scrolling via Lenis synced with GSAP ScrollTrigger
  useEffect(() => {
    if (!open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.45,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [open]);

  // Track active chapter for the minimal margin rail
  useEffect(() => {
    if (!open) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActiveChapter(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
    );
    CHAPTER_LIST.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [open]);

  // GSAP ScrollTrigger ornament line-draw across all chapter headers
  useEffect(() => {
    if (!open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".chapter-ornament").forEach((el) => {
        const rules = el.querySelectorAll(".rule");
        const diamond = el.querySelector(".diamond");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
        tl.fromTo(
          rules,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 1.1, ease: "power3.out" }
        ).fromTo(
          diamond,
          { scale: 0, opacity: 0, rotate: 0 },
          { scale: 1, opacity: 1, rotate: 45, duration: 0.65, ease: "back.out(1.7)" },
          "-=0.7"
        );
      });
    });

    return () => ctx.revert();
  }, [open]);

  const handleJumpChapter = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64, duration: 1.3 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleReleaseWish = () => {
    setWish((w) => w + 1);
    const colors = ["#f7deb0", "#e6c687", "#fff6e3", "#d88a9a", "#f2b86d"];
    const base = {
      particleCount: 48,
      spread: 72,
      startVelocity: 36,
      ticks: 240,
      gravity: 0.58,
      scalar: 0.9,
      colors,
      disableForReducedMotion: true,
    };
    confetti({ ...base, origin: { y: 0.72 } });
    setTimeout(() => {
      confetti({ ...base, particleCount: 28, angle: 60, origin: { x: 0.08, y: 0.78 } });
      confetti({ ...base, particleCount: 28, angle: 120, origin: { x: 0.92, y: 0.78 } });
    }, 260);

    const end = Date.now() + 2600;
    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 90,
        spread: 140,
        startVelocity: 8,
        gravity: 0.25,
        ticks: 220,
        scalar: 0.55,
        origin: { x: Math.random(), y: -0.05 },
        colors: ["#fff6e3", "#f7deb0", "#e6c687"],
        disableForReducedMotion: true,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    setTimeout(frame, 480);
  };

  const handleStartAudio = () => {
    startMusic();
    setAudioReady(true);
    setMuted(false);
  };

  const handleToggleAudio = () => {
    const nextMuted = toggleMusic();
    setAudioReady(true);
    setMuted(nextMuted);
  };

  return (
    <>
      <Sky />
      <StardustTrail />
      {audioReady && <AudioToggle muted={muted} onToggle={handleToggleAudio} />}

      {open ? (
        <>
          <ScrollThread />
          <AmbientGlow />
          <ChapterRail activeId={activeChapter} onJump={handleJumpChapter} />
          {wish > 0 && (
            <motion.div
              className="wish-sky-glow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2.2, ease: "easeOut" }}
              aria-hidden="true"
            />
          )}

          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="max-w-2xl mx-auto px-5 sm:px-6 pb-36"
          >
            <header className="min-h-screen flex flex-col items-center justify-center text-center gap-7 py-16">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.78, y: 0 }}
                transition={{ duration: 1.4, delay: 0.2 }}
                className="engraved text-[0.72rem] text-[#e6c687]"
              >
                January 9 · A Birthday Letter
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, filter: "blur(10px)", y: 14 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
                className="script text-[clamp(3.2rem,10vw,5.4rem)] px-2"
              >
                Happy Birthday, my rarest Astatine
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.8, delay: 0.35 }}
                className="hero-ring -mt-2"
              >
                <MoonlitSanctuary />
              </motion.div>

              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
                className="flex flex-col items-center gap-2 mt-2 opacity-75"
              >
                <span className="engraved text-[0.64rem] text-[#e6c687]">Our story begins below</span>
                <span className="block w-px h-7 bg-gradient-to-b from-[#e6c687] to-transparent" />
              </motion.div>
            </header>

            {PARTS.map((part, i) =>
              part.startsWith("PHOTO") ? (
                <PhotoFrame key={i} photo={PHOTOS[+part[5]]} tilt={+part[5] % 2 ? 2.4 : -2.4} />
              ) : (
                <ChapterSection key={i} index={i} text={part} chapter={CHAPTERS[i]} />
              )
            )}

            <Signature />
            <WishFinale wish={wish} onRelease={handleReleaseWish} />
          </motion.main>
        </>
      ) : (
        <Envelope onOpen={setLetter} lifted={!!letter} onStartAudio={handleStartAudio} />
      )}

      {letter && (
        <LetterOverlay from={letter} onCovered={() => setOpen(true)} onDone={() => setLetter(null)} />
      )}
    </>
  );
}
