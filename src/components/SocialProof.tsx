import { useEffect, useRef, useState } from "react";
import { complexes } from "../data/complexes";

const FOUNDED = 2012;
const FOLLOWERS = 11000; 
const DURATION = 1500; 

export default function SocialProof() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0); // 0-დან 1-მდე

  useEffect(() => {
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect(); 

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setProgress(1);
          return;
        }

        let start: number | undefined;
        const tick = (now: number) => {
          start ??= now;
          const t = Math.min((now - start) / DURATION, 1);
          setProgress(1 - (1 - t) ** 3); // ბოლოში ნელდება
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const stats = [
    { target: FOLLOWERS, suffix: "+", label: "გამომწერი Facebook-ზე" },
    { target: complexes.length, suffix: "", label: "საცხოვრებელი კომპლექსი" },
    { target: new Date().getFullYear() - FOUNDED, suffix: "+", label: "წლიანი გამოცდილება" },
  ];

  return (
    <section ref={ref} aria-labelledby="stats-title" className="px-[6%] py-16 text-white">
      <h2 id="stats-title" className="font-block mb-8 text-center text-4xl font-bold">
        ჩვენ რიცხვებში
      </h2>
      <dl className="grid divide-y divide-white/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {stats.map(({ target, suffix, label }) => (
          <div key={label} className="flex flex-col-reverse items-center gap-2 px-4 py-6 text-center">
            <dt className="text-base">{label}</dt>
            <dd className="font-block text-5xl font-bold text-white tabular-nums">
              {Math.round(target * progress).toLocaleString("de-DE")}
              {suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}