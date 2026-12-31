export default function AudioToggle({ muted, onToggle }) {
  return (
    <button
      type="button"
      className="audio-btn"
      onClick={onToggle}
      aria-label={muted ? "Play music box" : "Mute music box"}
      title={muted ? "Play music" : "Mute music"}
    >
      {muted ? (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5 6 9H2v6h4l5 4V5Z" />
          <line x1="22" y1="9" x2="16" y2="15" />
          <line x1="16" y1="9" x2="22" y2="15" />
        </svg>
      ) : (
        <span className="audio-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      )}
    </button>
  );
}

