import { useState } from "react";
import { complexes, mapLabels } from "../data/complexes";
import Hotspot from "./Hotspot";
import MapTooltip from "./MapTooltip";

export default function TbilisiMap() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="overflow-x-auto bg-[#fbf3dc]">
      <svg viewBox="0 0 1393 736" className="block w-full min-w-[900px]" onPointerLeave={() => setActive(null)}>
        <image href="/map.jpg" width="1393" height="736" />
        <rect x="380" y="8" width="636" height="40" fill="#fbf3dc" />
        <text x="698" y="36" textAnchor="middle" textLength="460" lengthAdjust="spacingAndGlyphs" className="fill-black font-block text-[20px]">
          CITY MANAGEMENT GROUP
        </text>
        {mapLabels.map((l) => (
          <text key={l.text} x={l.x} y={l.y} fontSize={l.size} textAnchor="middle" className="fill-black font-bold">{l.text}</text>
        ))}
        {complexes.map((c, i) => (
          <Hotspot key={c.name} id={`complex-${i}`} complex={c} active={active === i} onSelect={() => setActive(i)} onLeave={() => setActive(null)} />
        ))}
        {active !== null && <MapTooltip complex={complexes[active]} />}
      </svg>
    </div>
  );
}