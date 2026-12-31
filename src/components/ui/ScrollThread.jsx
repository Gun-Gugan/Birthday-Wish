import { motion, useScroll } from "framer-motion";

export default function ScrollThread() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="progress-thread" style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
}

