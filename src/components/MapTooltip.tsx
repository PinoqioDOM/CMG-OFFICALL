import type { Complex } from "../data/complexes";

export default function MapTooltip({ complex }: { complex: Complex }) {
  const points = complex.points.split(" ").map((p) => p.split(",").map(Number));
  const [centerX, top] = points[0];
  const half = complex.name.length * 7 + 16;
  const x = Math.min(Math.max(centerX, half), 1393 - half);

  return (
    <text
      x={x}
      y={top - 12}
      textAnchor="middle"
      paintOrder="stroke"
      strokeLinejoin="round"
      className="pointer-events-none fill-black stroke-white stroke-[6] font-sans text-[22px] font-bold"
    >
      {complex.name}
    </text>
  );
}