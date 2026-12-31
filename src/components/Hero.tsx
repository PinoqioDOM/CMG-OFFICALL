// src/components/Hero.tsx
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { contact } from "../data/contact";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "25%"]);

  return (
    <header ref={ref} className="relative min-h-svh overflow-hidden">
      <motion.img
        src="/hero.jpg"
        alt="CMG ასოების ფორმის შენობები"
        style={{ y }}
        className="absolute inset-0 size-full object-cover object-bottom"
      />
      <div className="absolute inset-0 bg-linear-to-t from-brand/90 to-transparent to-30%" />

      <div className="absolute inset-x-0 bottom-0 px-[6%] pb-5 text-center drop-shadow-lg">
        <h1 className="text-2xl font-bold md:text-4xl">საცხოვრებელი კომპლექსების სრული მენეჯმენტი</h1>
        <p className="mt-2">კომფორტი რომელსაც იმსახურებ</p>
      </div>
    </header>
  );
}