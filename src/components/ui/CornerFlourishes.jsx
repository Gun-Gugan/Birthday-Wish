export default function CornerFlourishes() {
  const path = "M2 24 C2 10 10 2 24 2 M2 16 C6 10 10 6 16 2 M6 6 L10 10";
  return (
    <>
      {["tl", "tr", "bl", "br"].map((pos) => (
        <svg
          key={pos}
          viewBox="0 0 26 26"
          className={`corner-flourish ${pos}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d={path} />
          <circle cx="3.5" cy="3.5" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      ))}
    </>
  );
}

