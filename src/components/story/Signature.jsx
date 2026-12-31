import { motion } from "framer-motion";
import { rise } from "../../utils/motion.js";

export default function Signature() {
  return (
    <motion.footer
      {...rise}
      className="text-center my-24 flex flex-col items-center gap-3"
    >
      <div className="chapter-ornament mb-3" aria-hidden="true">
        <span className="rule" />
        <span className="diamond" />
        <span className="rule right" />
      </div>
      <p className="italic text-[1.22rem] text-[#f4eee4]/82">
        Always yours in friendship,
      </p>
      <p className="sig-script">Guganraj</p>
      <p className="engraved text-[0.6rem] text-[#e6c687]/65 mt-1">
        January 9 · Written from the heart
      </p>
    </motion.footer>
  );
}

