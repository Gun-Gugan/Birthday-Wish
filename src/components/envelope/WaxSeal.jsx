export default function WaxSeal() {
  return (
    <svg viewBox="0 0 100 100" className="wax-svg" aria-hidden="true">
      <defs>
        <radialGradient id="waxBody" cx="36%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#d85c74" />
          <stop offset="38%" stopColor="#9e2a45" />
          <stop offset="78%" stopColor="#6c152b" />
          <stop offset="100%" stopColor="#430b19" />
        </radialGradient>
        <radialGradient id="waxSpec" cx="30%" cy="22%" r="36%">
          <stop offset="0%" stopColor="rgba(255,220,210,0.48)" />
          <stop offset="100%" stopColor="rgba(255,220,210,0)" />
        </radialGradient>
        <linearGradient id="waxRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4a0d1c" />
          <stop offset="50%" stopColor="#c44f68" />
          <stop offset="100%" stopColor="#3c0915" />
        </linearGradient>
      </defs>
      {/* Organic melted wax edge */}
      <path
        fill="url(#waxBody)"
        d="M50 4c9 0 14 5 22 6 8 1 16 8 18 17 2 8 6 14 6 23 0 9-5 15-7 23-2 8-10 15-18 18-8 3-13 5-21 5s-14-3-22-6c-8-3-16-9-19-17-3-8-5-15-5-23 0-8 3-16 6-23 3-8 10-14 18-17C36 7 42 4 50 4Z"
      />
      <ellipse cx="38" cy="28" rx="22" ry="16" fill="url(#waxSpec)" />
      {/* Recessed inner stamp ring */}
      <circle cx="50" cy="50" r="30" fill="none" stroke="url(#waxRim)" strokeWidth="2.5" opacity="0.85" />
      <circle cx="50" cy="50" r="25.5" fill="none" stroke="rgba(255,224,200,0.28)" strokeWidth="0.9" />
      {/* Embossed monogram */}
      <text
        x="50"
        y="58"
        textAnchor="middle"
        fill="#f8d8c4"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: "italic",
          fontSize: "27px",
          fontWeight: 500,
          letterSpacing: "0.02em",
          filter: "drop-shadow(0 1px 1px rgba(40,6,14,0.85))",
        }}
      >
        At
      </text>
    </svg>
  );
}

