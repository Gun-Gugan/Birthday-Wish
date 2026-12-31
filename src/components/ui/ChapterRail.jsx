import { CHAPTER_LIST } from "../../config.js";

export default function ChapterRail({ activeId, onJump }) {
  return (
    <nav className="chapter-rail" aria-label="Letter chapters">
      {CHAPTER_LIST.map((ch) => (
        <button
          key={ch.id}
          type="button"
          className={`chapter-dot ${activeId === ch.id ? "active" : ""}`}
          onClick={() => onJump(ch.id)}
          aria-label={`Chapter ${ch.numeral}: ${ch.title}`}
        >
          <span className="chapter-dot-label">
            {ch.numeral} · {ch.title}
          </span>
        </button>
      ))}
    </nav>
  );
}

