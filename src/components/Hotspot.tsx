// src/components/Hotspot.tsx
import type { Complex } from "../data/complexes";

interface HotspotProps {
  complex: Complex;
  id: string;
  active: boolean;
  onSelect: () => void;
  onLeave: () => void;
}

export default function Hotspot({ complex, id, active, onSelect, onLeave }: HotspotProps) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={complex.name}
      onPointerEnter={onSelect}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") onLeave();
      }}
      onFocus={onSelect}
      onBlur={onLeave}
      onClick={onSelect}
      className="cursor-pointer outline-none"
    >
      <clipPath id={id}>
        <polygon points={complex.points} />
      </clipPath>
      <polygon points={complex.points} fill="transparent" />
      <g className={`pointer-events-none transition-opacity duration-75 [filter:drop-shadow(0_0_6px_#ffb300)_drop-shadow(0_0_16px_#ffb300)] ${active ? "opacity-100" : "opacity-0"}`}>
        <image href="/map.jpg" width="1393" height="736" clipPath={`url(#${id})`} className="brightness-130 saturate-130" />
      </g>
    </g>
  );
}