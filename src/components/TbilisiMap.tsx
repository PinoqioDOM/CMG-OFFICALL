import { useState } from "react";
import { complexes, mapLabels } from "../data/complexes";
import Hotspot from "./Hotspot";
import MapTooltip from "./MapTooltip";

export default function TbilisiMap() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section>
      <div className="overflow-x-auto py-2">
        <svg viewBox="0 0 1393 736" className="block w-full min-w-[900px]" onPointerLeave={() => setActive(null)}>
          <image href="/map.jpg" width="1393" height="736" />
          <rect x="390" y="12" width="612" height="34" className="fill-brand" />
          <text x="696" y="36" textAnchor="middle" className="fill-white text-[21px] font-bold">CITY MANAGEMENT GROUP · ჩვენი კომპლექსები</text>
          {mapLabels.map((l) => (
            <text key={l.text} x={l.x} y={l.y} fontSize={l.size} textAnchor="middle" paintOrder="stroke" className="fill-brand stroke-[#fbf3dc] stroke-[4] font-bold">{l.text}</text>
          ))}
          {complexes.map((c, i) => (
            <Hotspot key={c.name} id={`complex-${i}`} complex={c} active={active === i} onSelect={() => setActive(i)} onLeave={() => setActive(null)} />
          ))}
          {active !== null && <MapTooltip complex={complexes[active]} />}
        </svg>
      </div>
    </section>
  );
}
