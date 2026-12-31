import type { Complex } from "../data/complexes";

export default function MapTooltip({ complex }: { complex: Complex }) {
  const points = complex.points.split(" ").map((p) => p.split(",").map(Number));
  const [centerX, top] = points[0];
  const width = complex.name.length * 13 + 32;
  const x = Math.min(Math.max(centerX, width / 2 + 8), 1385 - width / 2);

  return (
    <g className="pointer-events-none">
      <rect x={x - width / 2} y={top - 44} width={width} height="38" rx="19" className="fill-brand stroke-glow stroke-[3]" />
      <text x={x} y={top - 18} textAnchor="middle" className="fill-white text-[21px] font-bold">{complex.name}</text>
    </g>
  );
}
