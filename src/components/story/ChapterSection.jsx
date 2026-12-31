import { motion } from "framer-motion";
import { rise } from "../../utils/motion.js";
import CornerFlourishes from "../ui/CornerFlourishes.jsx";
import AstatineOrb from "./AstatineOrb.jsx";

export default function ChapterSection({ index, text, chapter }) {
  return (
    <article
      id={chapter ? `chapter-${index}` : undefined}
      className="my-24 sm:my-32"
    >
      {index === 4 && <AstatineOrb />}

      {chapter && (
        <motion.header {...rise} className="text-center mb-10">
          <p className="engraved text-[0.66rem] text-[#e6c687]/75 mb-2">
            Chapter {chapter.numeral}
          </p>
          <h2 className="script text-5xl sm:text-6xl">{chapter.title}</h2>
          <div className="chapter-ornament" aria-hidden="true">
            <span className="rule" />
            <span className="diamond" />
            <span className="rule right" />
          </div>
        </motion.header>
      )}

      <motion.section {...rise} className="paper">
        <CornerFlourishes />
        {text.split("\n").map((line, j) => {
          const isFirstLetter = index === 0 && j === 0;
          const isQuote = line.length < 74 && !isFirstLetter;
          return (
            <motion.p
              key={j}
              initial={{ opacity: 0.12, y: 10, filter: "blur(2.5px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{
                duration: isQuote ? 1.45 : 1.15,
                delay: Math.min(j * 0.06, 0.24),
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`mb-5 last:mb-0 ${
                isFirstLetter
                  ? "drop-cap"
                  : isQuote
                    ? "pull-quote my-6"
                    : ""
              }`}
            >
              {isQuote && <span className="quote-rule" aria-hidden="true" />}
              {line}
              {isQuote && <span className="quote-rule" aria-hidden="true" />}
            </motion.p>
          );
        })}
      </motion.section>
    </article>
  );
}

