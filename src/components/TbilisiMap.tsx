import { setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";
import { useState } from "react";
import Map, { Marker } from "react-map-gl/maplibre";

setWorkerUrl(workerUrl);
const STYLE = "https://tiles.openfreemap.org/styles/bright";

const complexes: [string, number, number][] = [
  ["დომუსი", 41.721, 44.735],
  ["ჰუალინგი", 41.7125, 44.8776],
  ["ალუბლები", 41.737, 44.79],
  ["მ2 კარტოზიაზე", 41.7231, 44.7488],
  ["მწვანე ალმასი", 41.7947, 44.7813],
  ["არაყიშვილი", 41.7091, 44.7669],
  ["მწვანე ბუდაპეშტი", 41.7289, 44.763],
  ["დემაქსი", 41.7196, 44.7168],
  ["გრინჰილი 1", 41.7174, 44.7175],
  ["გრინჰილი 2", 41.7174, 44.7145],
  ["ავტოგრაფი", 41.7238, 44.7613],
  ["აქსისი 75", 41.7119, 44.7423],
  ["აქსისი 49დ", 41.7112, 44.7434],
  ["საბურთალო პალასი", 41.7222, 44.7159],
  ["ბიოტა პარკი", 41.7204, 44.71],
  ["შენი სახლი", 41.7498, 44.7873],
  ["ლივინი", 41.709, 44.741],
  ["მწვანე უბანი ლისთან", 41.7391, 44.7057],
  ["რამადა", 41.6924, 44.823],
  ["კრწანისი", 41.6744, 44.8144],
  ["სიმეტრია პარკი", 41.681, 44.7665],
  ["თაუნ სქვეარი 1", 41.746, 44.7788],
  ["თაუნ სქვეარი ბიზნეს ცენტრი", 41.748, 44.7795],
  ["თაუნ სქვეარი 2", 41.744, 44.778],
  ["ბოჭორმა", 41.6859, 44.8302],
];

// უბნების ცენტრები (მიახლოებითი წერტილები)
const districts: [string, number, number][] = [
  ["საბურთალო", 41.7259, 44.7504],
  ["ვაკე", 41.7096, 44.7569],
  ["ვეძისი", 41.7327, 44.7639],
  ["დიღმის მასივი", 41.7593, 44.7728],
  ["დიდუბე", 41.7420, 44.7810],
  ["ნაძალადევი", 41.7326, 44.7969],
  ["ჩუღურეთი", 41.7120, 44.8050],
  ["მთაწმინდა", 41.6959, 44.7887],
  ["სოლოლაკი", 41.6897, 44.8003],
  ["ავლაბარი", 41.6926, 44.8152],
  ["ორთაჭალა", 41.6787, 44.8198],
  ["ისანი", 41.6865, 44.8408],
  ["სამგორი", 41.6866, 44.8594],
];

function BuildingIcon({ on }: { on: boolean }) {
  const glass = on ? "#ffb300" : "#bfe3ff";
  return (
    <svg
      viewBox="0 0 32 36"
      aria-hidden="true"
      className={`block h-8 w-7 origin-bottom transition ${on ? "scale-150 drop-shadow-[0_0_7px_#ffb300]" : "drop-shadow-[0_2px_2px_#0006]"}`}
    >
      <ellipse cx="16" cy="33.5" rx="14" ry="2.5" fill="#14233c" opacity=".25" />
      <path d="M5 9 16 13v21L5 30z" fill="#14233c" stroke="#fff" />
      <path d="M16 13 27 9v21l-11 4z" fill="#2c4a7c" stroke="#fff" />
      <path d="M5 9l11-5 11 5-11 4z" fill="#dbe7f5" stroke="#fff" />
      {[0, 6, 12].map((d) => (
        <g key={d} fill={glass}>
          <path d={`M7 ${13 + d}l7 2.5v2.5l-7-2.5z`} />
          <path d={`M18 ${15.5 + d}l7-2.5v2.5l-7 2.5z`} />
        </g>
      ))}
    </svg>
  );
}

export default function TbilisiMap() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="relative mx-auto h-[85svh] w-full overflow-hidden rounded-2xl">
      <Map
        initialViewState={{
          bounds: [[44.703, 41.673], [44.88, 41.797]],
          fitBoundsOptions: { padding: 28 },
        }}
        mapStyle={STYLE}
        attributionControl={false}
        onStyleData={(e) => {
          for (const layer of e.target.getStyle().layers) {
            const isCity = "source-layer" in layer && layer["source-layer"] === "place";
            if (isCity && e.target.getLayoutProperty(layer.id, "visibility") !== "none") {
              e.target.setLayoutProperty(layer.id, "visibility", "none");
            }
          }
        }}
        scrollZoom
        dragRotate={false}
        touchPitch={false}
        onLoad={(e) => e.target.setMaxBounds(e.target.getBounds())}
      >
        {districts.map(([name, lat, lng]) => (
          <Marker key={name} latitude={lat} longitude={lng} style={{ zIndex: 0, pointerEvents: "none" }}>
            <span className="whitespace-nowrap text-xs font-bold text-[#14233c] [text-shadow:0_0_3px_#fff,0_0_3px_#fff,0_0_3px_#fff]">
              {name}
            </span>
          </Marker>
        ))}

        {complexes.map(([name, lat, lng]) => {
          const on = active === name;
          return (
            <Marker key={name} anchor="bottom" latitude={lat} longitude={lng} style={{ zIndex: on ? 10 : 1 }}>
              <button
                type="button"
                aria-label={name}
                className="relative block cursor-pointer"
                onMouseEnter={() => setActive(name)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(name)}
                onBlur={() => setActive(null)}
              >
                {on && (
                  <span className="pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-glow bg-brand px-4 py-1 text-base font-bold text-white">
                    {name}
                  </span>
                )}
                <BuildingIcon on={on} />
              </button>
            </Marker>
          );
        })}
      </Map>
      {/* რუკის წყაროს მითითება სავალდებულოა */}
      <span className="pointer-events-none absolute bottom-1 right-2 text-[9px] text-black/45">
        © OpenStreetMap · OpenMapTiles · OpenFreeMap
      </span>
    </div>
  );
}