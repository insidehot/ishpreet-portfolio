/** Decorative 12-point star used for rotating accents. */
export default function Burst({ className }: { className?: string }) {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2, r = i % 2 ? 28 : 48;
    return `${(50 + Math.cos(a) * r).toFixed(2)},${(50 + Math.sin(a) * r).toFixed(2)}`;
  }).join(" ");
  return <svg aria-hidden viewBox="0 0 100 100" className={className}><polygon points={pts} fill="currentColor" /></svg>;
}
