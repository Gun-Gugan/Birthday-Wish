// Deterministic pseudo-random helper so star/mote/lantern positions stay stable across renders
export function seeded(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

